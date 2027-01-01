import {
  CheckboxField,
  FormDrawer,
  ModalFooter,
  SectionTitle,
  Select,
  Switch,
  useSubmitLock
} from '@tokenflash/core-ui';
import { Alert, Button, Flex, message, Spin } from 'antd';
import { useEffect, useState } from 'react';
import { loadMembers, updateAccess } from '../apis';
import { failureKey } from '../config/access';
import type { McpMember, McpTool, McpWorkspace } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';

interface Props {
  data: McpWorkspace;
  tool: McpTool;
  onClose: () => void;
  onSaved: () => void;
}

export default function ManageAccess({ data, tool, onClose, onSaved }: Props) {
  const { t } = useMcpText();
  const local =
    data.catalog.find((item) => item.slug === tool.slug)?.network === 'offline';
  const { loading, guard, run } = useSubmitLock();
  const [members, setMembers] = useState<McpMember[]>();
  const [loadError, setLoadError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [external, setExternal] = useState(tool.enabled && tool.allow_external);
  const [ids, setIds] = useState<number[]>(tool.enabled ? tool.user_ids : []);
  useEffect(() => {
    const controller = new AbortController();
    void loadMembers(controller.signal)
      .then(({ items }) => {
        if (!controller.signal.aborted) setMembers(items);
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });
    return () => controller.abort();
  }, [retry]);
  const canSave =
    !loading &&
    data.can_manage &&
    data.catalog.some(
      (item) => item.slug === tool.slug && item.availability !== 'restricted'
    ) &&
    (enabled ? Boolean(members && ids.length) : tool.enabled);
  const removed = tool.user_ids.filter((id) => !enabled || !ids.includes(id));
  const submit = () => {
    if (!canSave) return;
    guard(
      () =>
        void run(async () => {
          setError('');
          try {
            await updateAccess(tool.slug, {
              scope_id: data.scope_id,
              revision: tool.revision,
              enabled,
              allow_external: enabled && external,
              user_ids: enabled ? ids : []
            });
            message.success(t('saved'));
            onSaved();
          } catch (e) {
            setError(failureKey(e, 'saveFailed'));
          }
        })
    );
  };
  const close = () => {
    if (!loading) onClose();
  };
  return (
    <FormDrawer
      open
      width={640}
      title={t(tool.enabled ? 'manage' : 'enable') + ' · ' + tool.name}
      onCancel={close}
      footer={
        <Flex vertical gap={12}>
          {error && <Alert type="error" showIcon title={t(error)} />}
          <ModalFooter
            loading={loading}
            onCancel={close}
            cancelBtnProps={{ disabled: loading }}
            okBtnProps={{ disabled: !canSave, danger: !enabled }}
            onOk={submit}
            okText={t(enabled ? 'saveGrant' : 'disable')}
          />
        </Flex>
      }
    >
      <Flex vertical gap={16}>
        <Flex vertical gap={8} className={styles.panel}>
          <strong>
            {t('approvedTool')} · {t(local ? 'localTool' : 'readOnly')} · v
            {tool.revision}
          </strong>
          <code>{tool.tool}</code>
          <div className={styles.note}>
            {t(local ? 'localNote' : 'onlySearch')}
          </div>
        </Flex>
        <Switch
          label={t('switch')}
          checked={enabled}
          disabled={loading || !tool.enabled}
          onChange={setEnabled}
        />
        {enabled && (
          <>
            <SectionTitle>{t('members')}</SectionTitle>
            {loadError ? (
              <Alert
                type="error"
                title={t('memberError')}
                showIcon
                action={
                  <Button
                    onClick={() => {
                      setLoadError(false);
                      setRetry((n) => n + 1);
                    }}
                  >
                    {t('retry')}
                  </Button>
                }
              />
            ) : !members ? (
              <Spin />
            ) : (
              <>
                <Select
                  label={t('chooseMembers')}
                  aria-label={t('chooseMembers')}
                  required
                  mode="multiple"
                  maxCount={100}
                  value={ids}
                  disabled={loading}
                  showSearch={{ optionFilterProp: 'label' }}
                  onChange={setIds}
                  options={members.map((item) => ({
                    value: item.id,
                    label:
                      item.name +
                      ' · #' +
                      item.id +
                      (item.id === data.actor_id ? ' (' + t('me') + ')' : '')
                  }))}
                />
                <div className={styles.note}>{t('selfHint')}</div>
                {tool.enabled && tool.allow_external && (
                  <Alert type="warning" showIcon title={t('newRevision')} />
                )}
              </>
            )}
            <CheckboxField
              checked={external}
              disabled={loading}
              onChange={(e) => setExternal(e.target.checked)}
              label={t('allowExternal')}
              description={t('allowHint')}
            />
          </>
        )}
        {!enabled ? (
          <Alert type="warning" showIcon title={t('stopHint')} />
        ) : (
          (removed.length > 0 || (tool.allow_external && !external)) && (
            <Alert
              type="warning"
              showIcon
              title={t('removeHint', { count: removed.length })}
            />
          )
        )}
      </Flex>
    </FormDrawer>
  );
}
