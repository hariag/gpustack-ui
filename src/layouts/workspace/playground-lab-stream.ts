/** Strict, bounded browser wire for the opt-in workspace streaming lab. */
export type WorkspaceStreamCompletion = {
  text: string;
  inputTokens: number;
  outputTokens: number;
};

export class WorkspaceStreamInvalid extends Error {
  constructor() {
    super('Invalid or incomplete workspace stream');
  }
}

const MAX_WIRE_BYTES = 128 * 1024;
const MAX_RECORD_BYTES = 16 * 1024;
const MAX_RECORDS = 256;

function invalid(): never {
  throw new WorkspaceStreamInvalid();
}

function tokenCount(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value > 0 &&
    value <= 1_000_000
  );
}

/**
 * onDelta is a synchronous, provisional notification. The caller must clear it
 * if this function rejects, the scope changes, or the page is hidden/cached.
 * current() throws unless the original operation and generation still own the
 * view. Neither callback may persist content. Only return after clean HTTP EOF.
 */
export async function readWorkspaceStream(
  response: Response,
  expected: Readonly<{ organizationId: number; modelId: string }>,
  current: () => void,
  onDelta: (text: string) => void
): Promise<WorkspaceStreamCompletion> {
  const { organizationId, modelId } = expected;
  const mime = response.headers.get('content-type');
  const length = response.headers.get('content-length');
  if (
    !Number.isSafeInteger(organizationId) ||
    organizationId <= 0 ||
    organizationId > 2147483647 ||
    typeof modelId !== 'string' ||
    modelId.length === 0 ||
    modelId.length > 255 ||
    modelId.trim() !== modelId ||
    response.status !== 200 ||
    response.redirected ||
    mime?.split(';', 1)[0].trim().toLowerCase() !== 'application/x-ndjson' ||
    (length !== null &&
      (!/^[0-9]+$/u.test(length) || Number(length) > MAX_WIRE_BYTES)) ||
    !response.body
  ) {
    void response.body?.cancel().catch(() => {});
    return invalid();
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
  const encoder = new TextEncoder();
  let received = 0;
  let pending = '';
  let sequence = 0;
  let text = '';
  let terminal: Omit<WorkspaceStreamCompletion, 'text'> | undefined;
  let eof = false;

  function frame(raw: string) {
    if (
      !raw ||
      raw.includes('\r') ||
      encoder.encode(raw).length > MAX_RECORD_BYTES ||
      sequence >= MAX_RECORDS ||
      terminal
    ) {
      return invalid();
    }
    let data: unknown;
    try {
      data = JSON.parse(raw) as unknown;
    } catch {
      return invalid();
    }

    if (
      !Array.isArray(data) ||
      data[1] !== organizationId ||
      data[2] !== modelId ||
      data[3] !== sequence
    ) {
      return invalid();
    }
    if (data[0] === 'delta' && data.length === 5) {
      const delta: unknown = data[4];
      if (
        typeof delta !== 'string' ||
        !delta ||
        // Strings produced by the UTF-8 worker cannot contain a lone surrogate.
        decoderForString(encoder.encode(delta)) !== delta
      ) {
        return invalid();
      }
      current();
      text += delta;
      sequence++;
      onDelta(delta);
      return;
    }
    if (
      data[0] !== 'finish' ||
      data.length !== 6 ||
      !text.trim() ||
      !tokenCount(data[4]) ||
      !tokenCount(data[5])
    ) {
      return invalid();
    }
    current();
    sequence++;
    terminal = { inputTokens: data[4], outputTokens: data[5] };
  }

  function decoderForString(bytes: Uint8Array) {
    // Keep this independent from the stateful wire decoder above.
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
      bytes
    );
  }

  function accept(decoded: string) {
    pending += decoded;
    let start = 0;
    let end = pending.indexOf('\n');
    while (end !== -1) {
      frame(pending.slice(start, end));
      start = end + 1;
      end = pending.indexOf('\n', start);
    }
    if (start > 0) pending = pending.slice(start);
    if (pending.length > MAX_RECORD_BYTES || (terminal && pending)) {
      return invalid();
    }
  }

  try {
    for (;;) {
      current();
      let result: ReadableStreamReadResult<Uint8Array>;
      try {
        result = await reader.read();
      } catch {
        current();
        return invalid();
      }
      current();
      if (result.done) {
        eof = true;
        break;
      }
      received += result.value.byteLength;
      if (received > MAX_WIRE_BYTES) return invalid();
      let decoded: string;
      try {
        decoded = decoder.decode(result.value, { stream: true });
      } catch {
        return invalid();
      }
      accept(decoded);
    }
    let tail: string;
    try {
      tail = decoder.decode();
    } catch {
      return invalid();
    }
    if (
      (length !== null && received !== Number(length)) ||
      pending ||
      tail ||
      !terminal
    ) {
      return invalid();
    }
    current();
    return { text, ...terminal };
  } finally {
    if (!eof) void reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
