import { getNativeManagementFetch } from '@/utils/install-fetch';
import { DeleteModal } from '@gpustack/core-ui';
import { Link, useIntl } from '@umijs/max';
import { Alert, Button, Flex, Modal } from 'antd';
import { useLayoutEffect, useRef, useState } from 'react';
import {
  executeOwnerAction,
  type OwnerActionKind,
  type OwnerActionResult,
  type OwnerScope
} from './owner-write';

export default function OwnerAction({
  scope,
  kind,
  id,
  name,
  onSettled
}: {
  scope: OwnerScope;
  kind: OwnerActionKind;
  id: number;
  name: string;
  onSettled: () => void;
}) {
  const { formatMessage } = useIntl();
  const t = (key: string) =>
    formatMessage({ id: `workspace.ownerWrite.${key}` });
  const modalRef = useRef<any>(null);
  const lifetime = useRef<AbortController>();
  const pending = useRef(false);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [result, setResult] = useState<OwnerActionResult>();
  useLayoutEffect(() => {
    const controller = new AbortController();
    lifetime.current = controller;
    return () => controller.abort();
  }, [scope.actorId, scope.organizationId, id, kind]);
  const destructive = kind !== 'promote';
  const run = async (controller: AbortController) => {
    if (
      lifetime.current !== controller ||
      controller.signal.aborted ||
      pending.current
    )
      return;
    pending.current = true;
    setBusy(true);
    setResult(undefined);
    try {
      const outcome = await executeOwnerAction(
        getNativeManagementFetch(),
        scope,
        kind,
        id,
        controller.signal
      );
      if (controller.signal.aborted) return;
      setConfirm(false);
      if (outcome === 'ok') {
        onSettled();
      } else setResult(outcome);
    } catch {
      if (!controller.signal.aborted) setResult('failed');
    } finally {
      pending.current = false;
      if (!controller.signal.aborted) setBusy(false);
    }
  };
  const onOpen = () => {
    const controller = lifetime.current;
    if (!controller || controller.signal.aborted || pending.current) return;
    setResult(undefined);
    if (destructive) {
      modalRef.current?.show({
        content:
          kind === 'revoke'
            ? 'apikeys.table.apikeys'
            : 'organizations.preview.members',
        operation: 'common.delete.single.confirm',
        name,
        onOk: () => run(controller)
      });
    } else setConfirm(true);
  };
  return (
    <Flex vertical gap="small" style={{ minWidth: 0 }}>
      <Button
        size="small"
        danger={destructive}
        onClick={onOpen}
        loading={busy}
        aria-label={`${t(kind)}: ${name}`}
      >
        {t(kind)}
      </Button>
      {destructive && <DeleteModal ref={modalRef} />}
      {!destructive && (
        <Modal
          title={t('promote')}
          open={confirm}
          confirmLoading={busy}
          onCancel={() => !busy && setConfirm(false)}
          onOk={() => lifetime.current && run(lifetime.current)}
        >
          <p>{t('confirmPromotion')}</p>
          <p>{name}</p>
        </Modal>
      )}
      {result && (
        <Alert
          type={result === 'conflict' ? 'warning' : 'error'}
          showIcon
          title={t(result)}
          description={
            result === 'conflict' && kind === 'remove' ? (
              <Link to="/api-keys">{t('reviewKeys')}</Link>
            ) : undefined
          }
        />
      )}
    </Flex>
  );
}
