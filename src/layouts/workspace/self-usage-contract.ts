export const SELF_TOKEN_USAGE_PATH = '/usage/overview';
const DAYS = 7;

export function selfUsageDates(now = new Date()) {
  // Choose explicit dates from the user's current calendar. Use UTC date
  // arithmetic once the local year/month/day is selected, so DST does not
  // shorten or extend the inclusive range.
  const anchor = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const start = new Date(anchor);
  start.setUTCDate(start.getUTCDate() - DAYS + 1);
  return {
    start_date: start.toISOString().slice(0, 10),
    end_date: new Date(anchor).toISOString().slice(0, 10)
  };
}

export function projectSelfUsage(payload: unknown) {
  const result = payload as {
    summary?: Record<string, unknown>;
    group_by?: unknown;
    granularity?: unknown;
  } | null;
  if (
    !Array.isArray(result?.group_by) ||
    result.group_by.length !== 1 ||
    result.group_by[0] !== 'date' ||
    result.granularity !== 'day'
  ) {
    throw new Error('invalid usage grouping');
  }
  const { input_tokens, output_tokens, total_tokens } = result.summary ?? {};
  if (
    ![input_tokens, output_tokens, total_tokens].every(
      (value) =>
        typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
    )
  )
    throw new Error('invalid usage totals');
  return {
    input: Number(input_tokens),
    output: Number(output_tokens),
    total: Number(total_tokens)
  };
}

export async function readSelfTokenUsage(
  transport: typeof fetch,
  scope: number,
  dates: ReturnType<typeof selfUsageDates>,
  signal: AbortSignal
) {
  if (!Number.isSafeInteger(scope) || scope <= 0)
    throw new Error('workspace scope required');
  if (
    ![dates.start_date, dates.end_date].every(
      (date) =>
        /^\d{4}-\d{2}-\d{2}$/.test(date) &&
        Number.isFinite(Date.parse(date)) &&
        new Date(date).toISOString().slice(0, 10) === date
    ) ||
    Date.parse(dates.end_date) - Date.parse(dates.start_date) !==
      (DAYS - 1) * 86400000
  )
    throw new Error('invalid usage date range');
  signal.throwIfAborted();
  // POST is the API's read-only query method. Never accept a caller-supplied
  // scope/filter payload or use the legacy usage page's defaults.
  const response = await transport('/v2/usage/breakdown', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Organization-Id': String(scope)
    },
    credentials: 'same-origin',
    redirect: 'error',
    cache: 'no-store',
    signal,
    body: JSON.stringify({
      start_date: dates.start_date,
      end_date: dates.end_date,
      scope: 'self',
      group_by: ['date'],
      granularity: 'day',
      page: 1,
      perPage: DAYS
    })
  });
  if (!response.ok) throw new Error('self usage unavailable');
  const payload = await response.json();
  signal.throwIfAborted();
  return projectSelfUsage(payload);
}
