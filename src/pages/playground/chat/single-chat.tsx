import { useAssistantScope } from '@/components/assistant/page-context';
import AuthorizedTools from '@/components/authorized-tools';
import {
  asReference,
  searchDefinition,
  type Grant
} from '@/components/authorized-tools/protocol';
import { useIntl } from '@umijs/max';
import { Flex, Spin, Tag } from 'antd';
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import { CHAT_API } from '../apis';
import MessageInput from '../components/message-input';
import MessageContent from '../components/multiple-chat/message-content';
import { SearchContext } from '../components/multiple-chat/search-context';
import SystemMessage from '../components/multiple-chat/system-message';
import ProviderNotice from '../components/provider-notice';
import ReferenceParams from '../components/reference-params';
import RightContainer from '../components/right-container';
import ToolsConfig from '../components/tools-config';
import ViewCommonCode from '../components/view-common-code';
import { Roles, generateMessagesByListContent } from '../config';
import {
  buildRequestToolsParams,
  getActiveBuiltinToolNames
} from '../config/tools';
import { MessageItem, PlaygroundToolItem } from '../config/types';
import { LLM_METAKEYS, llmInitialValues } from '../hooks/config';
import usePlaygroundAssistantContext from '../hooks/use-assistant-context';
import useChatCompletion, {
  ToolOutputSubmission
} from '../hooks/use-chat-completion';
import { useInitLLmMeta } from '../hooks/use-init-llm';
import '../style/ground-llm.less';
import '../style/system-message-wrap.less';
import { generateLLMCode } from '../view-code/llm';
import DataForm from './forms';
import { ChatParamsConfig } from './params-config';
import QuickPrompts from './quick-prompts';

interface MessageProps {
  active: boolean;
  modelList: Global.BaseOption<string>[];
  loaded?: boolean;
  refreshModels?: (options?: {
    force?: boolean;
  }) => Promise<Global.BaseOption<string>[] | null>;
  ref?: any;
}

const GroundLeft: React.FC<MessageProps> = forwardRef((props, ref) => {
  const { modelList, active, refreshModels, loaded } = props;
  const intl = useIntl();
  const scope = useAssistantScope();
  const [offer, setOffer] = useState<{
    scope: string;
    model: string;
    grant: Grant;
  }>();
  const composer = useRef<{ appendPrompt: (text: string) => void }>(null);
  const [systemMessage, setSystemMessage] = useState('');
  const [toolsState, setToolsState] = useState<{
    tools: PlaygroundToolItem[];
    toolsEnabled: boolean;
  }>({
    tools: [],
    toolsEnabled: false
  });
  const [show, setShow] = useState(false);
  const [collapse, setCollapse] = useState(false);
  const scroller = useRef<any>(null);
  const activeSubmitEpochRef = useRef<number | null>(null);
  const submitEpochRef = useRef(0);
  const mountedRef = useRef(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const invalidatePendingSubmit = () => {
    submitEpochRef.current += 1;
    activeSubmitEpochRef.current = null;
    setRefreshing(false);
  };

  const {
    submitMessage,
    submitToolOutputs,
    handleStopConversation,
    handleAddNewMessage,
    handleClear,
    setMessageList,
    tokenResult,
    messageList,
    pendingToolCalls,
    loading
  } = useChatCompletion(scroller, (id) => intl.formatMessage({ id }));
  const {
    handleOnValuesChange,
    handleOnModelChange,
    syncModelMeta,
    formRef,
    setParams,
    paramsConfig,
    parameters,
    modelMeta
  } = useInitLLmMeta(
    { modelList, isChat: true },
    {
      defaultValues: llmInitialValues,
      defaultParamsConfig: ChatParamsConfig,
      metaKeys: LLM_METAKEYS
    }
  );
  usePlaygroundAssistantContext('chat', 'chat', parameters.model, active);

  useImperativeHandle(ref, () => {
    return {
      viewCode() {
        setShow(true);
      },
      setCollapse() {
        setCollapse(!collapse);
      },
      collapse: collapse
    };
  });

  const grant =
    offer && scope === offer.scope && parameters.model === offer.model
      ? offer.grant
      : undefined;
  const toolParameters = useMemo(() => {
    if (grant) return { tools: [searchDefinition(grant)] };
    return buildRequestToolsParams(toolsState.tools, toolsState.toolsEnabled);
  }, [toolsState, grant]);

  const requestParameters = useMemo(() => {
    return {
      ...parameters,
      ...toolParameters
    };
  }, [parameters, toolParameters]);

  const viewCodeContent = useMemo(() => {
    const resultList = systemMessage
      ? [{ role: Roles.System, content: systemMessage }]
      : [];
    const list = generateMessagesByListContent([...messageList]);
    return generateLLMCode({
      api: CHAT_API,
      parameters: {
        ...requestParameters,
        messages: [...resultList, ...list]
      }
    });
  }, [messageList, systemMessage, requestParameters]);

  const generateValidMessage = (message: Omit<MessageItem, 'uid'>) => {
    if (!message.content && !message.imgs?.length && !message.audio?.length) {
      return undefined;
    }
    return message;
  };

  const handleModelChange = (val: string) => {
    if (refreshing) {
      return;
    }
    invalidatePendingSubmit();
    setOffer(undefined);
    handleOnModelChange(val);
    refreshModels?.();
  };

  const handleStop = () => {
    invalidatePendingSubmit();
    handleStopConversation();
  };

  const handleClearMessages = () => {
    invalidatePendingSubmit();
    setOffer(undefined);
    handleClear();
  };

  const resolveRequestParameters = async (epoch: number) => {
    const latestModels = refreshModels
      ? await refreshModels({ force: true })
      : null;
    if (!mountedRef.current || epoch !== submitEpochRef.current) {
      return null;
    }
    const nextParameters = syncModelMeta(latestModels ?? undefined);
    return {
      ...nextParameters,
      ...toolParameters
    };
  };

  const handleSendMessage = (message: Omit<MessageItem, 'uid'>) => {
    if (
      pendingToolCalls ||
      activeSubmitEpochRef.current === submitEpochRef.current
    ) {
      return false;
    }
    const currentMessage = generateValidMessage(message);
    const epoch = submitEpochRef.current;
    activeSubmitEpochRef.current = epoch;
    setRefreshing(true);

    void (async () => {
      try {
        const latestParameters = await resolveRequestParameters(epoch);
        if (!latestParameters) {
          return;
        }
        submitMessage({
          system: systemMessage
            ? { role: Roles.System, content: systemMessage }
            : undefined,
          current: currentMessage,
          parameters: latestParameters,
          builtinToolNames: grant
            ? new Set<string>()
            : getActiveBuiltinToolNames(
                toolsState.tools,
                toolsState.toolsEnabled
              )
        });
      } finally {
        if (activeSubmitEpochRef.current === epoch) {
          activeSubmitEpochRef.current = null;
          if (mountedRef.current) {
            setRefreshing(false);
          }
        }
      }
    })();

    return true;
  };

  const handleSubmitToolOutputs = (outputs: ToolOutputSubmission[]) => {
    if (activeSubmitEpochRef.current === submitEpochRef.current) {
      return;
    }
    const epoch = submitEpochRef.current;
    activeSubmitEpochRef.current = epoch;
    setRefreshing(true);

    void (async () => {
      try {
        const latestParameters = await resolveRequestParameters(epoch);
        if (!latestParameters) {
          return;
        }
        submitToolOutputs({
          outputs,
          system: systemMessage
            ? { role: Roles.System, content: systemMessage }
            : undefined,
          parameters: latestParameters,
          builtinToolNames: grant
            ? new Set<string>()
            : getActiveBuiltinToolNames(
                toolsState.tools,
                toolsState.toolsEnabled
              )
        });
      } finally {
        if (activeSubmitEpochRef.current === epoch) {
          activeSubmitEpochRef.current = null;
          if (mountedRef.current) {
            setRefreshing(false);
          }
        }
      }
    })();
  };

  const handleCloseViewCode = () => {
    setShow(false);
  };

  return (
    <div className="ground-left-wrapper single-chat">
      <div className="ground-left">
        <div className="message-list-wrap" ref={scroller}>
          <>
            <div
              style={{
                marginBottom: 20
              }}
            >
              <SystemMessage
                style={{
                  borderRadius: 'var(--border-radius-container)',
                  overflow: 'hidden'
                }}
                systemMessage={systemMessage}
                setSystemMessage={setSystemMessage}
              ></SystemMessage>
            </div>

            <div className="content">
              {loaded && !messageList.length && !loading && !refreshing && (
                <QuickPrompts
                  model={parameters.model}
                  modelLabel={
                    modelList.find((item) => item.value === parameters.model)
                      ?.label
                  }
                  hasModels={modelList.length > 0}
                  onChoose={(text) => composer.current?.appendPrompt(text)}
                />
              )}
              <SearchContext.Provider
                value={
                  grant && active
                    ? {
                        name: grant.tool,
                        render: (call, fill) => (
                          <AuthorizedTools
                            key={JSON.stringify([
                              scope,
                              grant.tool,
                              call.id,
                              call.function.arguments
                            ])}
                            source="playground"
                            pending={{ grant, args: call.function.arguments }}
                            onAttach={(result) => {
                              fill(asReference(result));
                              return undefined;
                            }}
                          />
                        )
                      }
                    : null
                }
              >
                <MessageContent
                  messageList={messageList}
                  setMessageList={setMessageList}
                  onSubmitToolOutputs={handleSubmitToolOutputs}
                  editable={true}
                  loading={loading || refreshing}
                  actions={['upload', 'delete', 'copy', 'edit']}
                />
              </SearchContext.Provider>
              {loading && (
                <Spin size="small">
                  <div style={{ height: '46px' }}></div>
                </Spin>
              )}
            </div>
          </>
        </div>
        {tokenResult && !loading && (
          <div style={{ height: 40 }}>
            <ReferenceParams usage={tokenResult}></ReferenceParams>
          </div>
        )}
        <ProviderNotice options={modelList} model={parameters.model} />
        <div className="ground-left-footer">
          <MessageInput
            ref={composer}
            renderTools={(role) =>
              active &&
              scope && (
                <Flex align="center" gap={4}>
                  <AuthorizedTools
                    key={JSON.stringify([scope, parameters.model])}
                    source="playground"
                    disabled={
                      role !== Roles.User ||
                      loading ||
                      refreshing ||
                      Boolean(pendingToolCalls)
                    }
                    onPropose={
                      parameters.model && !grant && !toolsState.toolsEnabled
                        ? (selected) =>
                            setOffer({
                              scope,
                              model: parameters.model,
                              grant: selected
                            })
                        : undefined
                    }
                    onAttach={(result) => {
                      composer.current?.appendPrompt(asReference(result));
                      return undefined;
                    }}
                  />
                  {grant && (
                    <Tag
                      color="processing"
                      closable={!pendingToolCalls && !loading && !refreshing}
                      onClose={() => setOffer(undefined)}
                    >
                      {intl.formatMessage(
                        { id: 'authorizedTools.offered' },
                        { name: grant.name }
                      )}
                    </Tag>
                  )}
                </Flex>
              )
            }
            variant="card"
            defaultSize={{
              minRows: 2,
              maxRows: 6
            }}
            actions={['clear', 'layout', 'role', 'upload', 'add', 'paste']}
            defaultChecked={false}
            loading={loading || refreshing}
            disabled={!parameters.model || Boolean(pendingToolCalls)}
            addDisabled={Boolean(pendingToolCalls) || refreshing}
            isEmpty={!messageList.length}
            handleSubmit={handleSendMessage}
            addMessage={handleAddNewMessage}
            handleAbortFetch={handleStop}
            clearAll={handleClearMessages}
          />
        </div>
      </div>
      <RightContainer collapsed={collapse}>
        <DataForm
          ref={formRef}
          meta={modelMeta}
          modelDisabled={refreshing}
          onValuesChange={handleOnValuesChange}
          onModelChange={handleModelChange}
          paramsConfig={paramsConfig}
          initialValues={llmInitialValues}
          modelList={modelList}
          extra={
            <ToolsConfig
              tools={toolsState.tools}
              toolsEnabled={toolsState.toolsEnabled}
              onChange={(next) => {
                if (next.toolsEnabled && grant) {
                  if (pendingToolCalls || loading || refreshing) return;
                  setOffer(undefined);
                }
                setToolsState(next);
              }}
            />
          }
        />
      </RightContainer>
      <ViewCommonCode
        open={show}
        viewCodeContent={viewCodeContent}
        onCancel={handleCloseViewCode}
      ></ViewCommonCode>
    </div>
  );
});

export default GroundLeft;
