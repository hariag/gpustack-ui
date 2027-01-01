import HotKeys from '@/config/hotkeys';
import {
  HeaderLeft,
  HeaderRight,
  usePageContentStyle
} from '@/pages/_components/page-box';
import {
  FileImageOutlined,
  InboxOutlined,
  ScanOutlined,
  StopOutlined
} from '@ant-design/icons';
import { useIntl, useSearchParams } from '@umijs/max';
import {
  Alert,
  Button,
  Checkbox,
  Form,
  Image,
  Input,
  InputNumber,
  Segmented,
  Select,
  Spin,
  Tag,
  Upload
} from 'antd';
import { useEffect, useState } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { sendMediaRequest } from '../apis/media';
import ModelSelect from '../components/model-select';
import RightContainer from '../components/right-container';
import SampleInput from '../components/sample-input';
import ViewCodeButtons from '../components/view-code-buttons';
import ViewCommonCode from '../components/view-common-code';
import { FormContext } from '../config/form-context';
import { ModelAvailabilityContext } from '../config/model-availability';
import {
  buildMinerUFileParsePayload,
  buildVLMChatRequest,
  getModelOCRProfile,
  normalizeOCRResult
} from '../config/ocr';
import usePlaygroundAssistantContext from '../hooks/use-assistant-context';
import { useMediaTask } from '../hooks/use-media-task';
import { usePlaygroundModels } from '../hooks/use-playground-models';
import '../style/media.less';
import '../style/play-ground.less';
import { mediaCode } from '../view-code/media';
import { invalidFiles, isPDF, usePreview } from './preview';
import OCRResult, { type Result } from './result';

const presets = {
  plain: 'Recognize all visible text and return plain text.',
  markdown: 'Convert the document to Markdown while preserving its structure.',
  tables: 'Extract all tables and return them as Markdown tables.',
  json: 'Extract the document content as structured JSON.'
};

const defaultGeneration = {
  temperature: 0.7,
  top_p: 1,
  max_tokens: 4096,
  seed: undefined as number | undefined,
  stop: [] as string[]
};

export default function OCR() {
  const intl = useIntl();
  const t = (key: string) =>
    intl.formatMessage({ id: 'playground.ocr.' + key });
  const [search] = useSearchParams();
  const [form] = Form.useForm();
  const availability = usePlaygroundModels('ocr');
  const { items } = availability;
  const [model, setModel] = useState(search.get('model') || '');
  const selected = items.find((item) => item.value === model) ?? items[0];
  const name = selected?.value || '';
  const profile = getModelOCRProfile(selected);
  const miner = profile?.id === 'mineru';
  const [files, setFiles] = useState<File[]>([]);
  const [range, setRange] = useState('');
  const [fit, setFit] = useState(true);
  const [system, setSystem] = useState('');
  const [prompt, setPrompt] = useState('');
  const [preset, setPreset] = useState<keyof typeof presets>();
  const [gen, setGen] = useState(defaultGeneration);
  const [imageMode, setImageMode] = useState('gundam');
  const [options, setOptions] = useState({
    return_md: true,
    return_middle_json: true,
    formula_enable: true,
    table_enable: true
  });
  const [collapsed, setCollapsed] = useState(false);
  const [show, setShow] = useState(false);
  const { result, loading, error, setError, reset, run, stop } =
    useMediaTask<Result>();
  const { pages, preparing, failed } = usePreview(files, range);
  usePlaygroundAssistantContext('ocr', 'ocr', name);
  usePageContentStyle({ padding: 0 });
  const toggle = () => setCollapsed((prev) => !prev);
  useHotkeys(HotKeys.RIGHT.join(','), toggle, { preventDefault: true });
  const pdf = isPDF(files[0]);
  const invalid = invalidFiles(files, profile);
  const issue =
    error || (invalid ? t(invalid) : failed ? t('error.render') : undefined);
  const allowed = profile?.inputFormats ?? [
    'png',
    'jpg',
    'jpeg',
    'webp',
    'pdf'
  ];
  useEffect(() => {
    form.setFieldValue('model', name || undefined);
    reset();
    setPrompt(
      profile?.id === 'deepseek'
        ? '<|grounding|>Convert the document to markdown.'
        : 'document parsing.'
    );
    setPreset(undefined);
    setGen(defaultGeneration);
  }, [name, profile?.id, form, reset]);

  const chooseFiles = (batch: File[]) => {
    const next = isPDF(batch[0]) || pdf ? batch : [...files, ...batch];
    const issue = invalidFiles(next, profile);
    if (issue) {
      setError(t(issue));
      return;
    }
    reset();
    setFiles(next);
    setRange('');
  };
  const remove = (index?: number) => {
    reset();
    setFiles(index === undefined ? [] : files.filter((_, i) => i !== index));
    setRange('');
  };
  const params = {
    ...gen,
    stop: gen.stop.length ? gen.stop : undefined,
    image_mode: profile?.id === 'unlimited' ? imageMode : undefined
  };
  const vlm = (images: string[]) =>
    buildVLMChatRequest({
      model: name || '<model>',
      profile: profile?.id || 'deepseek',
      taskPrompt: prompt,
      systemMessage: system,
      images,
      parameters: params
    });
  const parse = buildMinerUFileParsePayload({
    model: name || '<model>',
    fileName: files[0]?.name || 'document.png',
    parameters: options
  });
  const example = () => {
    if (miner)
      return mediaCode({
        url: window.location.origin + parse.endpoint,
        fields: parse.fields,
        files: (files.length ? files.map((f) => f.name) : ['document.png']).map(
          (file) => ({ key: parse.fileField, name: file })
        )
      });
    const req = vlm(
      Array.from(
        { length: profile?.supportsMultiImage ? Math.max(pages.length, 1) : 1 },
        () => 'data:image/png;base64,<BASE64_PNG>'
      )
    );
    return mediaCode({
      url: window.location.origin + req.endpoint,
      fields: req.body
    });
  };

  const submit = () =>
    run(async (signal, update) => {
      if (miner) {
        const data = await sendMediaRequest(
          parse.endpoint,
          { ...parse.fields, files },
          signal,
          false
        );
        return normalizeOCRResult(data);
      }
      const batches = profile?.supportsMultiImage
        ? [pages]
        : pages.map((page) => [page]);
      const completed: Result[] = [];
      function combine(partial?: Result): Result {
        const values = partial ? [...completed, partial] : completed;
        if (values.length === 1) return values[0];
        return {
          raw: values.map((v) => v.raw).join('\n\n'),
          markdown: values.map((v) => v.markdown || v.raw).join('\n\n'),
          reasoning: values
            .map((v) => v.reasoning)
            .filter(Boolean)
            .join('\n'),
          json: values.map((v, i) => ({
            page: batches[i][0].page,
            content: v.json ?? v.raw
          })),
          blocks: values.flatMap((v, i) =>
            v.blocks.map((block) => ({ ...block, page: i }))
          )
        };
      }
      for (const batch of batches) {
        signal.throwIfAborted();
        const req = vlm(batch.map((p) => p.src));
        const data = await sendMediaRequest(
          req.endpoint,
          req.body,
          signal,
          true,
          (content) => {
            update(combine(normalizeOCRResult({ text: content })));
          }
        );
        completed.push(normalizeOCRResult(data));
        update(combine());
      }
      return combine();
    }, t('error.request'));

  const field = (id: string) =>
    intl.formatMessage({ id: 'playground.fields.' + id });
  const checkNames = {
    return_md: 'return_markdown',
    return_middle_json: 'return_layout_json',
    formula_enable: 'formula',
    table_enable: 'table'
  };
  const sliders = [
    { key: 'temperature', label: 'temperature', min: 0, max: 2, step: 0.1 },
    { key: 'top_p', label: 'topP', min: 0.01, max: 1, step: 0.05 },
    { key: 'max_tokens', label: 'maxTokens', min: 1, step: 1 },
    { key: 'seed', label: 'seed', min: 0, step: 1 }
  ] as const;
  return (
    <>
      <HeaderLeft>
        <h1 className="ais-page-title">
          {intl.formatMessage({ id: 'menu.playground.ocr' })}
        </h1>
      </HeaderLeft>
      <HeaderRight>
        <ViewCodeButtons
          activeKey=""
          handleToggleCollapse={toggle}
          handleViewCode={() => setShow(true)}
        />
      </HeaderRight>
      <ModelAvailabilityContext.Provider value={availability}>
        <div className="play-ground">
          <div className="tf-media-main">
            <div className="tf-media-columns">
              <section className="tf-media-pane tf-ocr-input">
                <div className="tf-media-head">
                  <h3>{t('input')}</h3>
                  {!files.length && !loading && allowed.includes('png') ? (
                    <SampleInput
                      kind="document"
                      onLoad={(file) => chooseFiles([file])}
                      onError={setError}
                    />
                  ) : (
                    <Button
                      size="small"
                      type="link"
                      disabled={!files.length || loading}
                      onClick={() => remove()}
                    >
                      {t('clear')}
                    </Button>
                  )}
                </div>
                <div className="tf-media-body ais-scroll-region">
                  <Upload.Dragger
                    multiple
                    showUploadList={false}
                    disabled={loading}
                    accept={allowed.map((ext) => '.' + ext).join(',')}
                    beforeUpload={(file, list) => {
                      if (file === list[0]) chooseFiles(list);
                      return Upload.LIST_IGNORE;
                    }}
                  >
                    <div className="tf-media-upload">
                      <InboxOutlined />
                      <strong>{t('upload')}</strong>
                      <span>
                        {allowed
                          .filter((x) => x !== 'jpeg')
                          .join(' · ')
                          .toUpperCase()}
                      </span>
                      <small>{t(miner ? 'imageLimit' : 'fileLimit')}</small>
                    </div>
                  </Upload.Dragger>
                  {!!files.length && (
                    <>
                      <div className="tf-ocr-files">
                        {files.map((file, i) => (
                          <Tag
                            key={i}
                            title={file.name}
                            icon={<FileImageOutlined />}
                            closable={!loading}
                            onClose={(e) => {
                              e.preventDefault();
                              remove(i);
                            }}
                          >
                            {file.name}
                          </Tag>
                        ))}
                      </div>
                      {pdf && (
                        <label className="tf-media-field">
                          {t('pages')}
                          <Input
                            value={range}
                            allowClear
                            disabled={loading}
                            onChange={(e) => {
                              reset();
                              setRange(e.target.value);
                            }}
                            placeholder={t('pagesHint')}
                          />
                        </label>
                      )}
                      <div className="tf-media-head">
                        <h3>{t('preview')}</h3>
                        <Segmented
                          size="small"
                          value={fit ? 'fit' : 'actual'}
                          options={['fit', 'actual'].map((key) => ({
                            value: key,
                            label: t(key)
                          }))}
                          onChange={(v) => setFit(v === 'fit')}
                        />
                      </div>
                      {preparing ? (
                        <div className="tf-media-empty">
                          <Spin />
                        </div>
                      ) : (
                        <Image.PreviewGroup>
                          {pages.map((page) => (
                            <figure
                              className={
                                'tf-ocr-preview ais-scroll-region' +
                                (fit ? '' : ' actual')
                              }
                              key={page.page}
                            >
                              <Image
                                width={fit ? '100%' : 'auto'}
                                src={page.src}
                                alt={intl.formatMessage(
                                  { id: 'playground.ocr.page' },
                                  { page: page.page }
                                )}
                              />
                              <figcaption>
                                {intl.formatMessage(
                                  { id: 'playground.ocr.page' },
                                  { page: page.page }
                                )}
                              </figcaption>
                            </figure>
                          ))}
                        </Image.PreviewGroup>
                      )}
                    </>
                  )}
                </div>
                {issue && (
                  <Alert
                    type="error"
                    showIcon
                    message={issue}
                    closable={!!error}
                    onClose={() => setError(undefined)}
                  />
                )}
                {loading ? (
                  <Button
                    block
                    size="large"
                    icon={<StopOutlined />}
                    onClick={stop}
                  >
                    {t('stop')}
                  </Button>
                ) : (
                  <Button
                    block
                    size="large"
                    type="primary"
                    icon={<ScanOutlined />}
                    disabled={
                      !name ||
                      !profile ||
                      !!invalid ||
                      !pages.length ||
                      preparing
                    }
                    onClick={submit}
                  >
                    {t('recognize')}
                  </Button>
                )}
              </section>
              <OCRResult value={result} loading={loading} pages={pages} />
            </div>
          </div>
          <RightContainer collapsed={collapsed}>
            <FormContext.Provider
              value={{
                modelList: items,
                onModelChange: setModel,
                modelDisabled: loading
              }}
            >
              <Form
                form={form}
                layout="vertical"
                disabled={loading}
                className="tf-media-form"
              >
                <ModelSelect title={t('parameters')} />
                {miner ? (
                  <div className="tf-media-settings">
                    <p className="tf-media-summary">{t('mineru')}</p>
                    {(
                      Object.keys(checkNames) as Array<keyof typeof checkNames>
                    ).map((key) => (
                      <Checkbox
                        key={key}
                        checked={options[key]}
                        onChange={(e) =>
                          setOptions({ ...options, [key]: e.target.checked })
                        }
                      >
                        {t(checkNames[key])}
                      </Checkbox>
                    ))}
                  </div>
                ) : (
                  profile && (
                    <>
                      {profile.id === 'unlimited' && (
                        <Form.Item label={t('imageMode')}>
                          <Segmented
                            block
                            options={['gundam', 'base']}
                            value={imageMode}
                            onChange={setImageMode}
                          />
                        </Form.Item>
                      )}
                      <Form.Item label={t('template')}>
                        <Select
                          value={preset}
                          placeholder={t('template')}
                          options={Object.keys(presets).map((value) => ({
                            value,
                            label: t('template.' + value)
                          }))}
                          onChange={(v: keyof typeof presets) => {
                            setPreset(v);
                            setPrompt(presets[v]);
                          }}
                        />
                      </Form.Item>
                      <Form.Item label={t('task')}>
                        <Input.TextArea
                          value={prompt}
                          autoSize={{ minRows: 2, maxRows: 6 }}
                          onChange={(e) => {
                            setPrompt(e.target.value);
                            setPreset(undefined);
                          }}
                          placeholder={t('task.placeholder')}
                        />
                      </Form.Item>
                      <Form.Item label={t('system')}>
                        <Input.TextArea
                          value={system}
                          autoSize={{ minRows: 2, maxRows: 6 }}
                          onChange={(e) => setSystem(e.target.value)}
                          placeholder={t('systemHint')}
                        />
                      </Form.Item>
                      <h3>{t('generation')}</h3>
                      {sliders.map(({ key, label, ...props }) => (
                        <Form.Item label={field(label)} key={key}>
                          <InputNumber
                            style={{ width: '100%' }}
                            {...props}
                            value={gen[key]}
                            onChange={(value) =>
                              setGen({
                                ...gen,
                                [key]: value ?? defaultGeneration[key]
                              })
                            }
                          />
                        </Form.Item>
                      ))}
                      <Form.Item label={field('stop')}>
                        <Select
                          mode="tags"
                          value={gen.stop}
                          onChange={(value) => setGen({ ...gen, stop: value })}
                          open={false}
                        />
                      </Form.Item>
                    </>
                  )
                )}
              </Form>
            </FormContext.Provider>
          </RightContainer>
        </div>
        {show && (
          <ViewCommonCode
            open
            onCancel={() => setShow(false)}
            viewCodeContent={example()}
            title={intl.formatMessage({ id: 'playground.viewcode' })}
          />
        )}
      </ModelAvailabilityContext.Provider>
    </>
  );
}
