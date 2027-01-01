import useUserSettings from '@/hooks/use-user-settings';
import { readResponseError } from '@/utils/download-stream';
import { Input } from '@tokenflash/core-ui';
import { YamlEditor } from '@tokenflash/core-ui/yaml-editor';
import { useIntl } from '@umijs/max';
import { Alert, Button, Flex, Typography, Upload } from 'antd';
import { createStyles } from 'antd-style';
import { useCallback, useEffect, useRef, useState } from 'react';
import { importRecipeURL } from '../../apis/nim-recipes';
import { NimError, parseUpload } from './deployment';

export const useNimText = () => {
  const intl = useIntl();
  return useCallback(
    (key: string) =>
      intl.formatMessage({ id: key.includes('.') ? key : 'nim.' + key }),
    [intl]
  );
};

export const engineOptions = [
  { value: 'vllm', label: 'vLLM' },
  { value: 'sglang', label: 'SGLang' }
];
export const engineName = (code: string) =>
  engineOptions.find((o) => o.value === code)?.label ?? code;

export async function showError(
  error: unknown,
  t: ReturnType<typeof useNimText>
) {
  if (error instanceof NimError) return t(error.message);
  const detail = await readResponseError(error);
  if (typeof detail === 'string' && detail) return detail;
  return (
    (error instanceof Error ? error.message : '') || t('common.message.fail')
  );
}

// Keep a single import control. The editor's default reader cannot reject
// invalid UTF-8 or participate in the pending-import submit lock.
const useEditorStyles = createStyles(({ css }) => ({
  editor: css`
    .ant-upload-wrapper {
      display: none;
    }
  `
}));

export function RecipeInput({
  value,
  onChange,
  disabled,
  sameTenant,
  onBusy
}: {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  sameTenant: () => boolean;
  onBusy: (busy: boolean) => void;
}) {
  const t = useNimText();
  const { isDarkTheme } = useUserSettings();
  const { styles } = useEditorStyles();
  const [remote, setRemote] = useState(false);
  const [url, setUrl] = useState('');
  const [digest, setDigest] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const controller = useRef<AbortController>();
  useEffect(() => () => controller.current?.abort(), []);
  const commit = (text: string) => {
    setError('');
    setDigest('');
    onChange?.(text);
  };
  const read = async (file?: File) => {
    if (disabled || loading || !sameTenant()) return;
    controller.current?.abort();
    const pending = new AbortController();
    controller.current = pending;
    setLoading(true);
    onBusy(true);
    setError('');
    try {
      const result = file
        ? { content: await parseUpload(file), sha256: '' }
        : await importRecipeURL(url.trim(), pending.signal);
      if (pending.signal.aborted || !sameTenant()) return;
      commit(result.content);
      setDigest(result.sha256);
      setUrl('');
      setRemote(false);
    } catch (err) {
      const detail = await showError(err, t);
      if (!pending.signal.aborted) setError(detail);
    } finally {
      if (!pending.signal.aborted) {
        setLoading(false);
        onBusy(false);
      }
    }
  };
  return (
    <Flex vertical gap={12}>
      <Flex align="center" wrap gap={8}>
        <Upload
          accept=".yml,.yaml"
          disabled={disabled || loading}
          maxCount={1}
          showUploadList={false}
          beforeUpload={(file) => {
            void read(file);
            return Upload.LIST_IGNORE;
          }}
        >
          <Button size="middle" disabled={disabled || loading}>
            {t('upload')}
          </Button>
        </Upload>
        <Button
          size="middle"
          onClick={() => setRemote(!remote)}
          disabled={disabled || loading}
        >
          Git / NGC / URL
        </Button>
        <Typography.Text type="secondary">
          UTF-8 · YAML · ≤ 1 MiB
        </Typography.Text>
      </Flex>
      {remote && (
        <Flex vertical gap={8}>
          <Input.Input
            label={t('remoteURL')}
            value={url}
            disabled={loading || disabled}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setUrl(e.target.value)
            }
          />
          <Flex align="center" gap={12}>
            <Typography.Text type="secondary">
              {t('remoteHint')}
            </Typography.Text>
            <Button
              loading={loading}
              disabled={disabled || !url.trim()}
              size="middle"
              onClick={() => read()}
            >
              {t('common.button.import')}
            </Button>
          </Flex>
        </Flex>
      )}
      {digest && (
        <Typography.Text className="font-mono" copyable>
          SHA-256 · {digest}
        </Typography.Text>
      )}
      {error && <Alert title={error} type="error" showIcon />}
      <div className={styles.editor}>
        <YamlEditor
          maxSize={1024 * 1024}
          value={value || ''}
          height={300}
          isDarkTheme={isDarkTheme}
          onChange={(text) => {
            if (!disabled && !loading && (text || '') !== (value || ''))
              commit(text || '');
          }}
        />
      </div>
    </Flex>
  );
}
