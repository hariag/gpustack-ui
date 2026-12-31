export type OCRProfileId = 'unlimited' | 'deepseek' | 'mineru';

export type OCRTransport = 'openai-vlm' | 'mineru-file-parse';

export interface OCRProfileDefinition {
  id: OCRProfileId;
  transport: OCRTransport;
  inputFormats: string[];
  supportsMultiImage: boolean;
  supportsReasoning: boolean;
  promptPrefix?: string;
}

export const OCR_PROFILE_DEFINITIONS: Record<
  OCRProfileId,
  OCRProfileDefinition
> = {
  unlimited: {
    id: 'unlimited',
    transport: 'openai-vlm',
    inputFormats: ['png', 'jpg', 'jpeg', 'webp', 'pdf'],
    supportsMultiImage: true,
    supportsReasoning: false,
    promptPrefix: '<image>'
  },
  deepseek: {
    id: 'deepseek',
    transport: 'openai-vlm',
    inputFormats: ['png', 'jpg', 'jpeg', 'webp', 'pdf'],
    supportsMultiImage: false,
    supportsReasoning: false,
    promptPrefix: '<image>\n'
  },
  mineru: {
    id: 'mineru',
    transport: 'mineru-file-parse',
    // mineru-vl-utils intentionally supports standalone images only. Full
    // document formats require the separate MinerU API/toolkit service.
    inputFormats: ['png', 'jpg', 'jpeg', 'webp'],
    supportsMultiImage: true,
    supportsReasoning: false
  }
};

const modelProfilePatterns: Array<[OCRProfileId, RegExp]> = [
  ['unlimited', /unlimited[-_ ]?ocr/i],
  ['deepseek', /deepseek[-_ ]?ocr/i],
  ['mineru', /mineru/i]
];

const normalizeProfileId = (value: string): OCRProfileId | undefined => {
  const normalized = value.toLowerCase();
  if (
    normalized === 'unlimited' ||
    normalized === 'deepseek' ||
    normalized === 'mineru'
  ) {
    return normalized;
  }
  return undefined;
};

export const getOCRProfile = (
  modelOrProfile: string
): OCRProfileDefinition | undefined => {
  const profileId = normalizeProfileId(modelOrProfile);
  if (profileId) {
    return OCR_PROFILE_DEFINITIONS[profileId];
  }

  const matched = modelProfilePatterns.find(([, pattern]) =>
    pattern.test(modelOrProfile)
  );
  return matched ? OCR_PROFILE_DEFINITIONS[matched[0]] : undefined;
};

export const getModelOCRProfile = (item?: Global.BaseOption<string>) => {
  const meta = item?.meta;
  const name =
    meta?.tokenflash?.ocr_profile ||
    meta?.aistack?.ocr_profile ||
    meta?.ocr_profile ||
    item?.value ||
    '';
  return typeof name === 'string' ? getOCRProfile(name) : undefined;
};

const getFileExtension = (filename: string) => {
  const extension = filename.split('.').pop();
  return extension?.toLowerCase() || '';
};

export const isOCRFileSupported = (
  modelOrProfile: string,
  filename: string
) => {
  const profile = getOCRProfile(modelOrProfile);
  return Boolean(profile?.inputFormats.includes(getFileExtension(filename)));
};

interface BuildVLMChatRequestParams {
  model: string;
  profile: OCRProfileId | string;
  systemMessage?: string;
  taskPrompt: string;
  images: string[];
  parameters?: Record<string, any>;
}

export const buildVLMChatRequest = ({
  model,
  profile: profileValue,
  systemMessage,
  taskPrompt,
  images,
  parameters = {}
}: BuildVLMChatRequestParams) => {
  const profile = getOCRProfile(profileValue);
  if (!profile || profile.transport !== 'openai-vlm') {
    throw new Error(
      `OCR profile does not support VLM requests: ${profileValue}`
    );
  }

  const prompt = `${profile.promptPrefix || ''}${taskPrompt}`;
  const messages: any[] = [];
  if (systemMessage?.trim()) {
    messages.push({ role: 'system', content: systemMessage.trim() });
  }
  messages.push({
    role: 'user',
    content: [
      { type: 'text', text: prompt },
      ...images.map((url) => ({
        type: 'image_url',
        image_url: { url }
      }))
    ]
  });

  const body: Record<string, any> = {
    model,
    messages,
    stream: true,
    stream_options: { include_usage: true }
  };

  ['temperature', 'top_p', 'max_tokens', 'seed', 'stop'].forEach((key) => {
    if (parameters[key] !== undefined && parameters[key] !== null) {
      body[key] = parameters[key];
    }
  });

  if (parameters.image_mode) {
    body.images_config = { image_mode: parameters.image_mode };
  }

  return {
    endpoint: '/v1/chat/completions',
    body
  };
};

export interface OCRLayoutBlock {
  text: string;
  box: number[];
  page?: number;
}

export const parseOCRLayout = (raw: string): OCRLayoutBlock[] => {
  if (!raw) return [];

  const blocks: OCRLayoutBlock[] = [];
  const pattern = /<\|ref\|>([\s\S]*?)<\|det\|>\s*(\[\[[\d,\s]+\]\])/g;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(raw))) {
    try {
      const boxes = JSON.parse(match[2]);
      if (Array.isArray(boxes) && Array.isArray(boxes[0])) {
        blocks.push({
          text: match[1].trim(),
          box: boxes[0]
        });
      }
    } catch {
      // Keep malformed provider output available in the Raw tab.
    }
  }

  return blocks;
};

const getResponseText = (response: any): string => {
  if (typeof response === 'string') return response;
  const content = response?.choices?.[0]?.message?.content;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .filter((item) => item?.type === 'text')
      .map((item) => item.text || '')
      .join('');
  }
  return response?.text || response?.output_text || '';
};

export const normalizeOCRResult = (response: any) => {
  const raw = getResponseText(response);
  const blocks: OCRLayoutBlock[] = [];
  for (const [index, page] of (Array.isArray(response?.pages)
    ? response.pages
    : []
  ).entries()) {
    if (!Array.isArray(page?.blocks)) continue;
    for (const block of page.blocks) {
      const box = block?.bbox;
      if (
        Array.isArray(box) &&
        box.length === 4 &&
        box.every((n: number) => Number.isFinite(n) && n >= 0 && n <= 1)
      ) {
        blocks.push({
          text: String(block.content || block.type || ''),
          box: box.map((n: number) => n * 1000),
          page: index
        });
      }
    }
  }
  const markdown =
    response?.markdown ||
    response?.md_content ||
    response?.data?.markdown ||
    response?.data?.md_content;
  const json =
    response?.json ||
    response?.middle_json ||
    response?.full_json ||
    response?.data?.json ||
    response?.data?.middle_json ||
    response?.data?.full_json;

  return {
    raw,
    markdown: typeof markdown === 'string' ? markdown : undefined,
    json,
    blocks: blocks.length ? blocks : parseOCRLayout(raw),
    reasoning:
      response?.reasoning ||
      response?.reasoning_content ||
      response?.choices?.[0]?.message?.reasoning_content ||
      ''
  };
};

interface MinerUFileParsePayloadParams {
  model: string;
  fileName: string;
  parameters?: Record<string, any>;
}

export const buildMinerUFileParsePayload = ({
  model,
  fileName,
  parameters = {}
}: MinerUFileParsePayloadParams) => {
  const fields: Record<string, string> = { model };
  Object.entries(parameters).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    fields[key] = Array.isArray(value) ? JSON.stringify(value) : String(value);
  });

  return {
    endpoint: '/v1/ocr/file_parse',
    fileField: 'files',
    fileName,
    fields
  };
};

export const OCR_PREVIEW_PAGE_LIMIT = 8;

export const getOCRPreviewPageNumbers = (range: string, total: number) => {
  if (!range.trim())
    return Array.from(
      { length: Math.min(total, OCR_PREVIEW_PAGE_LIMIT) },
      (_, i) => i + 1
    );
  const pages = new Set<number>();
  for (const part of range.split(/[,，]/)) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) return [];
    const first = Number(match[1]);
    const last = Number(match[2] || first);
    if (
      first < 1 ||
      last > total ||
      last < first ||
      last - first >= OCR_PREVIEW_PAGE_LIMIT
    )
      return [];
    for (let page = first; page <= last; page++) pages.add(page);
    if (pages.size > OCR_PREVIEW_PAGE_LIMIT) return [];
  }
  return [...pages].sort((a, b) => a - b);
};
