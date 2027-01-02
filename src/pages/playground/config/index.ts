import { TOKENFLASH_API_BASE_URL } from '@/config/settings';
import _ from 'lodash';
import { CREAT_IMAGE_API } from '../apis';
import { AudioData, MessageItem, ToolCallItem } from './types';

export const Roles = {
  User: 'user',
  Assistant: 'assistant',
  System: 'system',
  Tool: 'tool'
};
export const playGroundRoles = [
  {
    key: Roles.User,
    label: 'playground.user'
  },
  {
    key: Roles.Assistant,
    label: 'playground.assitant'
  }
];

export const formatMessageParams = (messageList: any[]) => {
  const result: any[] = [];

  messageList.forEach((item) => {
    const { role, content, title, imgs, uid } = item;
    content?.forEach((contentItem: any) => {
      if (contentItem.type === 'text') {
        result.push({
          role,
          content: contentItem.text
        });
      }
      if (contentItem.type === 'image_url') {
        result.push({
          role,
          content: [
            {
              ...contentItem
            }
          ]
        });
      }
    });
  });
  return result;
};

/**
 * Strips leading `<think>...</think>` (including leading unclosed `<think>...`)
 * blocks from historical assistant message content so prior reasoning is never
 * re-injected into subsequent API requests or View Code, without disturbing
 * literal `<think>` / `</think>` mentions inside normal response prose.
 */
export const stripAssistantReasoning = (content: string): string => {
  if (!content) return '';
  if (!content.includes('<think>')) {
    return content;
  }

  let remaining = content;
  let stripped = false;

  while (true) {
    const trimmedLeft = remaining.trimStart();
    if (!trimmedLeft.startsWith('<think>')) {
      break;
    }
    stripped = true;
    const endIndex = trimmedLeft.indexOf('</think>', 7);
    if (endIndex === -1) {
      return '';
    }
    remaining = trimmedLeft.slice(endIndex + 8);
  }

  return stripped ? remaining.trimStart() : content;
};

const sanitizeToolCallsForRequest = (toolCalls: ToolCallItem[]) =>
  toolCalls.map((call) => ({
    id: call.id,
    type: call.type,
    function: {
      name: call.function.name,
      arguments: call.function.arguments
    }
  }));

export const generateMessagesByListContent = (
  messageList: any[],
  multimodal?: boolean
) => {
  if (!messageList.length) return [];
  return messageList.map((item: MessageItem) => {
    const normalizedContent =
      item.role === Roles.Assistant
        ? item.reasoning_content
          ? item.content || ''
          : stripAssistantReasoning(item.content || '')
        : item.content;

    // image
    if (item.imgs?.length || item.audio?.length) {
      const content: any[] = [];
      // image
      _.each(item.imgs, (img: { uid: string | number; dataUrl: string }) => {
        content.push({
          type: 'image_url',
          image_url: {
            url: img.dataUrl
          }
        });
      });

      // audio
      if (item.audio?.length) {
        _.each(item.audio, (audioItem: AudioData) => {
          content.push({
            type: 'input_audio',
            input_audio: {
              data: audioItem.base64,
              format: audioItem.format
            }
          });
        });
      }

      if (normalizedContent) {
        content.push({
          type: 'text',
          text: normalizedContent
        });
      }

      return {
        role: item.role,
        content: content
      };
    }

    if (item.role === Roles.Tool) {
      return {
        role: Roles.Tool,
        tool_call_id: item.tool_call_id,
        content: item.content ?? ''
      };
    }

    if (item.role === Roles.Assistant && item.tool_calls?.length) {
      return {
        role: Roles.Assistant,
        content: normalizedContent.trim() ? normalizedContent : null,
        tool_calls: sanitizeToolCallsForRequest(item.tool_calls)
      };
    }

    // for multimodal model, if there is text content but no image or audio, also send as multimodal format
    if (
      multimodal &&
      normalizedContent &&
      !item.imgs?.length &&
      !item.audio?.length
    ) {
      return {
        role: item.role,
        content: [
          {
            type: 'text',
            text: normalizedContent
          }
        ]
      };
    }

    const baseMessage = _.omit(item, [
      'uid',
      'imgs',
      'audio',
      'name',
      'title',
      'tool_calls',
      'tool_call_id',
      'reasoning_content'
    ]);

    if (item.role === Roles.Assistant) {
      return {
        ...baseMessage,
        content: normalizedContent
      };
    }

    return baseMessage;
  });
};

export const OpenAIViewCode = {
  chat: {
    api: 'chat/completions',
    clientType: 'chat.completions.create',
    logcommand: 'choices[0].message.content'
  },
  embeddings: {
    api: 'embeddings',
    clientType: 'embedding.create',
    logcommand: 'data[0].embedding'
  },
  images: {
    api: 'images/generations',
    clientType: 'images.generate',
    logcommand: 'data[0].b64_json'
  },
  imageAdvanced: {
    api: `${CREAT_IMAGE_API}`,
    clientType: 'images.generate',
    logcommand: {
      python: "json()['data'][0]['b64_json']",
      node: 'data.data[0].b64_json'
    }
  },
  rerank: {
    api: `/${TOKENFLASH_API_BASE_URL}/rerank`,
    logcommand: {
      python: 'json()',
      node: 'data'
    }
  }
};

export const SpeechToTextFormat = ['.mp3', '.mp4', '.wav', '.m4a'];

export const extractErrorMessage = (result: any) => {
  const errorMsg =
    result?.data?.data?.detail ||
    result?.data?.data?.message ||
    result?.data?.error?.message ||
    result?.data?.error ||
    result?.data?.detail ||
    result?.data?.message ||
    result?.error?.message ||
    result?.detail ||
    result?.message ||
    result?.data ||
    (result?.error === true ? 'Unknown error' : result?.error);

  if (errorMsg) {
    if (typeof errorMsg === 'string') {
      return errorMsg;
    }
    // Non-string bodies: stringify defensively — a circular value must not
    // turn an error display into a crash.
    try {
      return JSON.stringify(errorMsg);
    } catch {
      return 'Unknown error';
    }
  }
  try {
    if (typeof result === 'string') {
      return result;
    }
    return JSON.stringify(result) ?? 'Unknown error';
  } catch {
    return 'Unknown error';
  }
};

export const scaleImageSize = (size: { width: number; height: number }) => {
  const { width, height } = size;
  const scale = 64;
  const newWidth = Math.floor(width / scale) * scale;
  const newHeight = Math.floor(height / scale) * scale;
  return { width: newWidth, height: newHeight };
};

// png, jpg, jpeg
const acceptImageType = ['image/png', 'image/jpg', 'image/jpeg'];
export const EDIT_IMAGE_ACCEPT = acceptImageType.join(',');

export const defaultLanguages = [
  { label: 'Auto', value: 'auto' },
  { label: 'English', value: 'en' },
  { label: '中文', value: 'zh' },
  { label: '日本語', value: 'ja' },
  { label: '한국어', value: 'ko' },
  { label: 'Français', value: 'fr' },
  { label: 'Deutsch', value: 'de' }
];
