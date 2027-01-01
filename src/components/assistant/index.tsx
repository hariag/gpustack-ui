// Compose the drawer and standalone workspace. Keep turn state in useConversation
// and message rendering in ConversationMessages.

import {
  AppstoreOutlined,
  DisconnectOutlined,
  ExportOutlined,
  MinusOutlined,
  PlusOutlined,
  PushpinFilled,
  PushpinOutlined,
  ReloadOutlined,
  SafetyCertificateFilled
} from '@ant-design/icons';
import { IconFont } from '@tokenflash/core-ui';
import { preloadYamlEditor } from '@tokenflash/core-ui/yaml-editor';
import { useAccess, useIntl, useLocation, useNavigate } from '@umijs/max';
import { Button, Flex, Spin, Tooltip } from 'antd';
import {
  Suspense,
  lazy,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react';
import { createPortal } from 'react-dom';
import AuthorizedTools from '../authorized-tools';
import { asReference } from '../authorized-tools/protocol';
import {
  DEFAULT_CONTEXT_MESSAGES,
  assistantModelKey,
  getAssistantModels,
  isAssistantModelAvailable,
  pickDefaultAssistantModel,
  type AssistantModel,
  type ToolRounds
} from './api';
import AssistantLauncher from './assistant-launcher';
import { AssistantNavigationContext, hashUrl } from './assistant-link';
import AssistantSettings from './assistant-settings';
import AssistantShell from './assistant-shell';
import Composer from './composer-input';
import ComposerPicker, { type AssistantModelList } from './composer-picker';
import ConversationMessages from './conversation-messages';
import {
  DeploymentLogsContext,
  type DeploymentLogTarget
} from './deployment-progress';
import FlashMascot from './flash-mascot';
import styles from './index.module.less';
import { useAssistantModel } from './use-assistant-model';
import { useConversation } from './use-conversation';
import { useSessionTimeout, useWorkspace } from './use-workspace';
import { ActionWorkspace } from './workspace';

const WorkspaceHub = lazy(() => import('./workspace-hub'));

const ViewLogsModal = lazy(
  () => import('@/pages/llmodels/components/view-logs-modal')
);

const computeAssistantLayout = (
  width: number,
  panelWidth: number,
  standalone: boolean,
  pinned: boolean
) => {
  // Reserve the expanded console sidebar, page gutters and a comfortable main content area.
  const maxPanelWidth = Math.min(600, width - 220 - 48 - 680);
  const canPin = maxPanelWidth >= 360;
  const dockWidth = Math.min(panelWidth, maxPanelWidth);
  const drawerWidth = standalone
    ? width
    : canPin && pinned
      ? dockWidth
      : Math.min(480, width - 32);
  return { maxPanelWidth, canPin, dockWidth, drawerWidth };
};

export default function Assistant({
  actionContainer,
  mode = 'drawer'
}: {
  mode?: 'drawer' | 'standalone';
  actionContainer?: HTMLElement | null;
}) {
  const { selection, scope, save, rounds, contextMessages } =
    useAssistantModel();
  const standalone = mode === 'standalone';
  // Wait for the organization atom to hydrate before consuming a scoped handoff.
  const [ready, setReady] = useState(!standalone);
  useEffect(() => {
    if (standalone) setReady(true);
  }, [standalone]);
  if (!scope || !ready) return null;
  return (
    <AssistantWorkspace
      key={mode + scope}
      scope={scope}
      standalone={standalone}
      actionContainer={actionContainer}
      savedSelection={selection}
      onSelectModel={save}
      rounds={rounds}
      contextMessages={contextMessages}
    />
  );
}

function AssistantWorkspace({
  scope,
  standalone,
  actionContainer,
  savedSelection,
  onSelectModel,
  rounds,
  contextMessages = DEFAULT_CONTEXT_MESSAGES
}: {
  actionContainer?: HTMLElement | null;
  scope: string;
  standalone: boolean;
  savedSelection?: AssistantModel;
  onSelectModel: (model: AssistantModel, onlyIfUnset?: boolean) => void;
  rounds: ToolRounds;
  contextMessages?: number;
}) {
  const intl = useIntl();
  const { key: routeKey } = useLocation();
  const navigate = useNavigate();
  const t = (id: string) => intl.formatMessage({ id: `assistant.${id}` });
  const { canSeeOrgAdmin } = useAccess();
  const [open, setOpen] = useState(standalone);
  const [modelList, setModelList] = useState<AssistantModelList>({
    status: 'loading'
  });
  const models = modelList.status === 'loaded' ? modelList.models : undefined;
  const selection =
    savedSelection &&
    models &&
    isAssistantModelAvailable(savedSelection, models)
      ? savedSelection
      : undefined;
  const unavailableSelection = !!savedSelection && !!models && !selection;
  const modelRequest = useRef<AbortController>();
  const [logTarget, setLogTarget] = useState<DeploymentLogTarget>();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [viewport, setViewport] = useState(() =>
    typeof window === 'undefined' ? 0 : window.innerWidth
  );
  const [pinned, setPinned] = useState(false);
  const [left, setLeft] = useState(false);
  const [panelWidth, setPanelWidth] = useState(460);
  const [otherDrawerOpen, setOtherDrawerOpen] = useState(false);
  const visibleOpen = open && !otherDrawerOpen;
  const { maxPanelWidth, canPin, dockWidth, drawerWidth } =
    computeAssistantLayout(viewport, panelWidth, standalone, pinned);
  const docked = !standalone && visibleOpen && canPin && pinned;
  const clearSession = useRef<(forget?: boolean) => void>(() => {});
  const steward = useWorkspace(scope, open || !!logTarget, (forget) =>
    clearSession.current(forget)
  );

  const {
    draft,
    restricted,
    messages,
    logIndex,
    sending,
    transferring,
    canPopOut,
    handleSend,
    stop,
    reset,
    handlePopOut
  } = useConversation({
    scope,
    workspace: steward.turn,
    onInvalid: steward.invalidate,
    standalone,
    selection,
    rounds,
    contextMessages
  });
  const { openRequest, editor } = draft;
  const { inputRef } = editor;
  const { entries, error } = messages;
  clearSession.current = (forget) => {
    setLogTarget(undefined);
    setSettingsOpen(false);
    reset(forget);
  };
  const canReset =
    !transferring &&
    (entries.length > 0 ||
      !!error ||
      !!editor.snapshot.input.trim() ||
      !!editor.snapshot.mentions.length ||
      !!editor.snapshot.references.length ||
      !!editor.snapshot.images.length ||
      (editor.hasContext && !!editor.context.excerpt));

  const touch = useSessionTimeout(canReset || sending || transferring, () => {
    clearSession.current();
    steward.setHub(undefined);
    if (!standalone) setOpen(false);
  });
  const available = steward.ready && !!steward.workspace;
  const runSkill = (kind: import('./api').InspectionKind) => {
    if (
      !available ||
      restricted ||
      sending ||
      transferring ||
      !steward.workspace?.skills.includes(kind)
    )
      return;
    touch();
    steward.setHub(undefined);
    void handleSend({ inspection: kind, content: t('hub.skill.' + kind) });
  };

  const loadModels = async () => {
    if (!steward.turn) return;
    modelRequest.current?.abort();
    const controller = new AbortController();
    modelRequest.current = controller;
    setModelList((previous) =>
      previous.status === 'loaded' ? previous : { status: 'loading' }
    );
    let nextModels;
    try {
      nextModels = await getAssistantModels(
        controller.signal,
        steward.turn.scope
      );
    } catch {
      if (!controller.signal.aborted)
        setModelList((previous) =>
          previous.status === 'loaded' ? previous : { status: 'error' }
        );
      return;
    }
    if (controller.signal.aborted) return;
    setModelList({ status: 'loaded', models: nextModels });
    if (!savedSelection) {
      const model = pickDefaultAssistantModel(nextModels);
      if (model) onSelectModel(model, true);
    }
  };

  useEffect(() => {
    if (!open || !available) return;
    void loadModels();
    // JsonEditor uses the same lazy Monaco bundle. Fetch it during the
    // conversation so expanding the first editable card need not wait for it.
    if (canSeeOrgAdmin) void preloadYamlEditor();
    return () => modelRequest.current?.abort();
  }, [open, available, steward.workspace?.scope]);

  const handleOpen = () => {
    if (open) return;
    setOpen(true);
  };

  useEffect(() => {
    if (!open && !standalone) return;
    const syncViewport = () => {
      const next = window.innerWidth;
      setViewport((previous) => {
        if (previous === next) return previous;
        const before = computeAssistantLayout(
          previous,
          panelWidth,
          standalone,
          pinned
        );
        const after = computeAssistantLayout(
          next,
          panelWidth,
          standalone,
          pinned
        );
        return before.maxPanelWidth === after.maxPanelWidth &&
          before.canPin === after.canPin &&
          before.dockWidth === after.dockWidth &&
          before.drawerWidth === after.drawerWidth
          ? previous
          : next;
      });
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, [open, panelWidth, standalone, pinned]);
  useLayoutEffect(() => {
    if (standalone || !open) return;
    const update = () => {
      setOtherDrawerOpen(
        !!document.querySelector(
          '.ant-drawer.ant-drawer-open:not(.tokenflash-assistant-drawer)'
        )
      );
    };
    update();
    const selector = '.ant-drawer:not(.tokenflash-assistant-drawer)';
    const includesDrawer = (node: Node) =>
      node instanceof window.Element &&
      (node.matches(selector) || !!node.querySelector(selector));
    const observer = new window.MutationObserver((mutations) => {
      if (
        mutations.some((mutation) =>
          mutation.type === 'attributes'
            ? mutation.target instanceof window.Element &&
              mutation.target.matches(selector)
            : [...mutation.addedNodes, ...mutation.removedNodes].some(
                includesDrawer
              )
        )
      )
        update();
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: ['class']
    });
    return () => observer.disconnect();
  }, [open, standalone]);
  useEffect(() => {
    if (!openRequest) return;
    if (standalone) setLogTarget(undefined);
    else handleOpen();
    draft.attachLogs();
  }, [openRequest]);
  useEffect(() => {
    if (open && openRequest) inputRef.current?.focus({ preventScroll: true });
  }, [open, openRequest]);
  useEffect(() => {
    setLogTarget(undefined);
    draft.cancelReplacement();
  }, [routeKey]);

  const handleClose = () => {
    modelRequest.current?.abort();
    if (steward.temporary) clearSession.current();
    steward.setHub(undefined);
    draft.cancelReplacement();
    setOpen(false);
  };
  const handleModelManagement = (path: string) => {
    if (standalone) {
      window.open(hashUrl(path), '_blank', 'noopener,noreferrer');
      return;
    }
    handleClose();
    navigate(path);
  };
  const handleViewLogs = (target: DeploymentLogTarget) => {
    setLogTarget(target);
    if (!standalone && !docked) handleClose();
  };

  const modelRequired = unavailableSelection
    ? 'settings.unavailable'
    : !selection && models && entries.length
      ? 'composer.required'
      : undefined;
  if (standalone && transferring && steward.status === 'ready') return <Spin />;

  return (
    <DeploymentLogsContext.Provider value={handleViewLogs}>
      {logTarget && available && (
        <Suspense fallback={null}>
          <ViewLogsModal
            key={logTarget.url}
            {...logTarget}
            open
            onCancel={() => setLogTarget(undefined)}
          />
        </Suspense>
      )}
      {!standalone &&
        actionContainer &&
        createPortal(
          <AssistantLauncher
            open={open}
            sending={sending}
            onSide={setLeft}
            onToggle={open ? handleClose : handleOpen}
          />,
          actionContainer
        )}
      <AssistantNavigationContext.Provider
        value={standalone ? 'standalone' : handleClose}
      >
        <ActionWorkspace.Provider value={steward.workspace?.scope}>
          <div
            style={{ display: 'contents' }}
            onKeyDownCapture={touch}
            onPointerDownCapture={touch}
            onWheelCapture={touch}
            onInputCapture={touch}
          >
            <AssistantShell
              standalone={standalone}
              docked={canPin && pinned}
              left={left}
              dockWidth={dockWidth}
              maxPanelWidth={maxPanelWidth}
              setPanelWidth={setPanelWidth}
              otherDrawerOpen={otherDrawerOpen}
              visibleOpen={visibleOpen}
              restoreFocus={!logTarget && !otherDrawerOpen}
              afterOpenChange={(visible) => {
                if (visible && openRequest)
                  inputRef.current?.focus({ preventScroll: true });
              }}
              title={
                <Flex justify="space-between" align="center" gap="small">
                  <Flex align="center" gap={8} className={styles.heading}>
                    <FlashMascot size={36} face={sending ? 'busy' : 'ready'} />
                    <span>
                      {steward.temporary ? t('hub.privateTitle') : t('title')}
                    </span>
                  </Flex>
                  <Flex gap={6} align="center" style={{ marginInlineEnd: -5 }}>
                    <Tooltip title={t('hub.title')}>
                      <Button
                        type="text"
                        size="small"
                        aria-label={t('hub.title')}
                        className={styles.drawerAction}
                        icon={<AppstoreOutlined />}
                        disabled={!available}
                        onClick={() => steward.setHub('skills')}
                      />
                    </Tooltip>
                    <Tooltip title={t('newConversation')}>
                      <Button
                        size="small"
                        type="text"
                        className={styles.drawerAction}
                        icon={<PlusOutlined />}
                        aria-label={t('newConversation')}
                        disabled={!canReset || !available}
                        onClick={() => clearSession.current()}
                      />
                    </Tooltip>
                    <Tooltip title={t('settings.title')}>
                      <Button
                        size="small"
                        type="text"
                        className={styles.drawerAction}
                        icon={
                          <IconFont
                            type="icon-ai-settings"
                            style={{ fontSize: 16 }}
                          />
                        }
                        aria-label={t('settings.title')}
                        disabled={!available}
                        onClick={() => setSettingsOpen(true)}
                      />
                    </Tooltip>
                    {!standalone && (
                      <>
                        {canPin && (
                          <Tooltip
                            title={t(pinned ? 'buddy.float' : 'buddy.pin')}
                          >
                            <Button
                              type="text"
                              size="small"
                              className={styles.drawerAction}
                              aria-label={t(
                                pinned ? 'buddy.float' : 'buddy.pin'
                              )}
                              aria-pressed={pinned}
                              icon={
                                pinned ? <PushpinFilled /> : <PushpinOutlined />
                              }
                              onClick={() => setPinned(!pinned)}
                            />
                          </Tooltip>
                        )}
                        <Tooltip title={t('openInNewTab')}>
                          <Button
                            size="small"
                            type="text"
                            className={styles.drawerAction}
                            icon={<ExportOutlined />}
                            aria-label={t('openInNewTab')}
                            disabled={!canPopOut}
                            onClick={() => handlePopOut(handleClose)}
                          />
                        </Tooltip>
                        <span
                          className={styles.headerDivider}
                          aria-hidden="true"
                        />
                        <Tooltip title={t('buddy.minimize')}>
                          <Button
                            size="small"
                            type="text"
                            className={styles.drawerAction}
                            icon={<MinusOutlined />}
                            aria-label={t('close')}
                            onClick={handleClose}
                          />
                        </Tooltip>
                      </>
                    )}
                  </Flex>
                </Flex>
              }
              onClose={handleClose}
              footer={
                <div
                  hidden={!available}
                  style={{ display: available ? 'contents' : 'none' }}
                >
                  <Composer
                    key={messages.conversationId}
                    draft={editor}
                    drawerWidth={drawerWidth}
                    sending={sending}
                    transferring={transferring}
                    logIndex={logIndex}
                    showWelcome={!entries.length && !!selection}
                    modelRequired={modelRequired}
                    hasSelection={!!selection}
                    onSend={() => void handleSend()}
                    onStop={stop}
                    restricted={restricted}
                    tools={
                      visibleOpen &&
                      available && (
                        <AuthorizedTools
                          key={
                            messages.conversationId +
                            (selection ? assistantModelKey(selection) : '')
                          }
                          source="assistant"
                          disabled={
                            sending ||
                            transferring ||
                            editor.readingFiles ||
                            !!editor.welcomeReplacement
                          }
                          onAttach={(result) =>
                            editor.addSearchResult(
                              result.grant.slug,
                              asReference(result)
                            )
                          }
                        />
                      )
                    }
                    picker={
                      open && (
                        <ComposerPicker
                          list={modelList}
                          selection={selection}
                          disabled={sending}
                          canManageModels={canSeeOrgAdmin}
                          onSelect={onSelectModel}
                          onRefresh={loadModels}
                        />
                      )
                    }
                  />
                </div>
              }
            >
              {open && !available && (
                <Flex
                  vertical
                  align="center"
                  justify="center"
                  gap="middle"
                  style={{ height: '100%', padding: 24, textAlign: 'center' }}
                >
                  {steward.status === 'checking' ? (
                    <Spin />
                  ) : (
                    <>
                      <div className={styles.guardMascot}>
                        <FlashMascot size={94} face="ready" />
                        {steward.status === 'offline' ? (
                          <DisconnectOutlined />
                        ) : (
                          <SafetyCertificateFilled />
                        )}
                      </div>
                      <span className={styles.guardInfo} role="status">
                        {t(
                          steward.status === 'offline'
                            ? 'hub.offline'
                            : 'hub.changed'
                        )}
                      </span>
                      <Button
                        icon={<ReloadOutlined />}
                        type="primary"
                        onClick={() =>
                          steward.status === 'offline'
                            ? steward.refresh()
                            : window.location.reload()
                        }
                      >
                        {t(
                          steward.status === 'offline'
                            ? 'composer.retry'
                            : 'hub.reload'
                        )}
                      </Button>
                    </>
                  )}
                </Flex>
              )}
              <div
                hidden={!available}
                style={{
                  height: '100%',
                  minHeight: 0,
                  display: available ? 'contents' : 'none'
                }}
              >
                <ConversationMessages
                  messages={messages}
                  workspace={steward.workspace}
                  favorites={steward.preferences?.preferences?.favorites}
                  onHub={steward.setHub}
                  temporary={steward.temporary}
                  open={open}
                  visibleOpen={visibleOpen && available}
                  restricted={Boolean(restricted)}
                  drawerWidth={drawerWidth}
                  modelList={modelList}
                  selection={selection}
                  onChooseExample={draft.chooseWelcomeExample}
                  onManageModels={handleModelManagement}
                  onLoadModels={loadModels}
                />
              </div>
            </AssistantShell>
            {steward.hub && available && (
              <Suspense fallback={<Spin />}>
                <WorkspaceHub
                  steward={steward}
                  provider={selection?.source === 'provider'}
                  busy={sending || transferring || editor.readingFiles}
                  restricted={!!restricted}
                  onCheck={runSkill}
                  messageCount={
                    entries.filter((e) => !e.inProgress && !e.omitted).length
                  }
                  attachmentCount={
                    entries.reduce(
                      (n, e) =>
                        n +
                        (e.images?.length || 0) +
                        (e.references?.length || 0) +
                        Number(!!e.evidence),
                      0
                    ) +
                    editor.snapshot.images.length +
                    editor.snapshot.references.length +
                    Number(!!editor.context.excerpt)
                  }
                  hasDraft={
                    !!editor.snapshot.input || !!editor.snapshot.mentions.length
                  }
                  contextMessages={contextMessages}
                  clear={() => {
                    clearSession.current();
                    steward.setHub(undefined);
                  }}
                />
              </Suspense>
            )}
          </div>
        </ActionWorkspace.Provider>
      </AssistantNavigationContext.Provider>
      {settingsOpen && available && (
        <AssistantSettings
          scope={steward.workspace!.scope}
          onClose={() => setSettingsOpen(false)}
          onSave={() => {
            setSettingsOpen(false);
            if (open) void loadModels();
          }}
          sending={sending}
        />
      )}
    </DeploymentLogsContext.Provider>
  );
}
