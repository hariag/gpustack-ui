import { CloudOutlined } from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { usesProvider } from '../config/provider-routing';

export default function ProviderNotice({
  options,
  model
}: {
  options: Global.BaseOption<string>[];
  model?: string;
}) {
  const intl = useIntl();
  if (!usesProvider(options, model)) return null;
  return (
    <div role="note" className="provider-notice">
      <CloudOutlined />
      <span>{intl.formatMessage({ id: 'playground.provider.notice' })}</span>
    </div>
  );
}
