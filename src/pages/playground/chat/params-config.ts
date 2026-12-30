import { ParamsSchema } from '../config/types';

export const ChatParamsConfig: ParamsSchema[] = [
  {
    type: 'Slider',
    name: 'temperature',
    label: {
      text: 'playground.fields.temperature',
      isLocalized: true
    },
    description: {
      text: 'playground.params.temperature.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      max: 2,
      step: 0.01,
      labelWidth: 314,
      inputnumber: true
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Slider',
    name: 'max_tokens',
    label: {
      text: 'playground.fields.maxTokens',
      isLocalized: true
    },
    description: {
      text: 'playground.params.maxtokens.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      min: 1,
      step: 1,
      labelWidth: 314,
      inputnumber: true
    },
    initAttrs: (meta: any) => {
      return {
        max: meta?.max_tokens || 16 * 1024
      };
    },
    formItemAttrs: {
      // core-ui Slider emits 0 when InputNumber is cleared; omit max_tokens instead of sending 0
      normalize(value: number | null | undefined) {
        return value && value > 0 ? value : undefined;
      },
      // Keep both controls empty when switching away from a manual limit.
      getValueProps(value: number | undefined) {
        return { value: value ?? null };
      }
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Slider',
    name: 'top_p',
    label: {
      text: 'playground.fields.topP',
      isLocalized: true
    },
    description: {
      text: 'playground.params.topp.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      max: 1,
      step: 0.01,
      labelWidth: 314,
      inputnumber: true
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Slider',
    name: 'frequency_penalty',
    label: {
      text: 'playground.fields.frequency',
      isLocalized: true
    },
    description: {
      text: 'playground.params.frequency_penalty.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      max: 2,
      min: -2,
      step: 0.01,
      labelWidth: 314,
      inputnumber: true
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Slider',
    name: 'presence_penalty',
    label: {
      text: 'playground.fields.presence',
      isLocalized: true
    },
    description: {
      text: 'playground.params.presence_penalty.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      max: 2,
      min: -2,
      step: 0.01,
      labelWidth: 314,
      inputnumber: true
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Select',
    name: 'reasoning_effort',
    options: [
      { label: 'None', value: 'none' },
      { label: 'Minimal', value: 'minimal' },
      { label: 'Low', value: 'low' },
      { label: 'Medium', value: 'medium' },
      { label: 'High', value: 'high' },
      { label: 'XHigh', value: 'xhigh' },
      { label: 'Max', value: 'max' }
    ],
    label: {
      text: 'playground.fields.reasoning',
      isLocalized: true
    },
    attrs: {
      allowClear: true
    },
    formItemAttrs: {
      // clearing the field must drop it from the request, not send an empty value
      normalize(value: string) {
        return value || undefined;
      }
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'InputNumber',
    name: 'seed',
    label: {
      text: 'playground.fields.seed',
      isLocalized: true
    },
    description: {
      text: 'playground.params.seed.tips',
      html: false,
      isLocalized: true
    },
    attrs: {
      min: 0
    },
    rules: [
      {
        required: false
      }
    ]
  },
  {
    type: 'Input',
    name: 'stop',
    label: {
      text: 'playground.fields.stop',
      isLocalized: true
    },
    description: {
      text: 'playground.params.stop.tips',
      html: false,
      isLocalized: true
    },
    formItemAttrs: {
      normalize(value: string) {
        return value || null;
      }
    },
    attrs: {},
    rules: [
      {
        required: false
      }
    ]
  }
];
