import { useIntl } from '@umijs/max';
import { Button } from 'antd';
import { useEffect, useRef, useState } from 'react';

const inputs = {
  document: { name: 'model-services.png', type: 'image/png' },
  audio: { name: 'inference-tour.mp3', type: 'audio/mpeg' }
};

/** The same preview and validation path is used for samples and local files.
 * Dropping a real file or starting a recording unmounts this button. */
export default function SampleInput({
  kind,
  onLoad,
  onError
}: {
  kind: keyof typeof inputs;
  onLoad: (file: File) => void;
  onError: (message: string) => void;
}) {
  const intl = useIntl();
  const [loading, setLoading] = useState(false);
  const pending = useRef<AbortController>();
  useEffect(() => () => pending.current?.abort(), []);
  const load = async () => {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    try {
      const { name, type } = inputs[kind];
      const response = await fetch('/static/tokenflash/examples/' + name, {
        signal: controller.signal,
        credentials: 'same-origin'
      });
      if (
        !response.ok ||
        response.headers.get('content-type')?.includes('text/html')
      )
        throw new Error('sample');
      const blob = await response.blob();
      if (!blob.size) throw new Error('empty');
      if (!controller.signal.aborted) onLoad(new File([blob], name, { type }));
    } catch {
      if (!controller.signal.aborted)
        onError(intl.formatMessage({ id: 'playground.sample.error' }));
    } finally {
      pending.current = undefined;
      if (!controller.signal.aborted) setLoading(false);
    }
  };
  return (
    <Button type="link" size="small" loading={loading} onClick={load}>
      {intl.formatMessage({ id: 'playground.sample.' + kind })}
    </Button>
  );
}
