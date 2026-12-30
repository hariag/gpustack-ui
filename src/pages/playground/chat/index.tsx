import breakpoints from '@/config/breakpoints';
import HotKeys from '@/config/hotkeys';
import { modelCategoriesMap } from '@/pages/llmodels/config';
import { MessageOutlined, OneToOneOutlined } from '@ant-design/icons';
import { useWindowResize } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { useMemoizedFn } from 'ahooks';
import { Segmented, Tabs, TabsProps } from 'antd';
import _ from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import {
  HeaderLeft,
  HeaderRight,
  usePageContentStyle
} from '../../_components/page-box';
import { queryModelsList } from '../apis';
import MultipleChat from '../components/multiple-chat';
import ViewCodeButtons from '../components/view-code-buttons';
import { ModelAvailabilityContext } from '../config/model-availability';
import '../style/play-ground.less';
import SingleChat from './single-chat';

const Playground: React.FC = () => {
  const intl = useIntl();
  const { size } = useWindowResize();
  const [activeKey, setActiveKey] = useState('chat');
  const groundLeftRef = useRef<any>(null);
  const groundRerankerRef = useRef<any>(null);
  const [modelList, setModelList] = useState<Global.BaseOption<string>[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [listFailed, setListFailed] = useState(false);
  const [manualRefresh, setManualRefresh] = useState(false);
  const modelListRef = useRef<Global.BaseOption<string>[]>([]);
  const mountedRef = useRef(false);
  const requestIdRef = useRef(0);
  const latestAppliedRequestIdRef = useRef(0);
  const inFlightFetchRef = useRef<{
    requestId: number;
    promise: Promise<Global.BaseOption<string>[] | null>;
  } | null>(null);

  const fetchModels = useMemoizedFn(
    (options?: {
      force?: boolean;
    }): Promise<Global.BaseOption<string>[] | null> => {
      if (!options?.force && inFlightFetchRef.current) {
        return inFlightFetchRef.current.promise;
      }

      const requestId = ++requestIdRef.current;
      const promise = (async () => {
        try {
          const params = {
            categories: modelCategoriesMap.llm,
            with_meta: true
          };
          const res = await queryModelsList(params);
          const list = _.map(res.data || [], (item: any) => {
            return {
              value: item.id,
              label: item.id,
              meta: item.meta
            };
          }) as Global.BaseOption<string>[];

          if (requestId >= latestAppliedRequestIdRef.current) {
            latestAppliedRequestIdRef.current = requestId;
            if (mountedRef.current) setListFailed(false);
            if (mountedRef.current && !_.isEqual(modelListRef.current, list)) {
              modelListRef.current = list;
              setModelList(list);
            }
            return list;
          }
          return modelListRef.current;
        } catch (error) {
          if (mountedRef.current && requestId === requestIdRef.current)
            setListFailed(true);
          console.error(error);
          return null;
        } finally {
          if (mountedRef.current) {
            setLoaded(true);
          }
          if (inFlightFetchRef.current?.requestId === requestId) {
            inFlightFetchRef.current = null;
          }
        }
      })();

      inFlightFetchRef.current = { requestId, promise };
      return promise;
    }
  );

  const optionsList = useMemo(() => {
    return [
      {
        label: intl.formatMessage({ id: 'menu.playground.chat' }),
        value: 'chat',
        icon: <MessageOutlined />
      },
      {
        label: intl.formatMessage({ id: 'menu.compare' }),
        value: 'compare',
        icon: <OneToOneOutlined />
      }
    ];
  }, [intl]);

  const handleViewCode = useMemoizedFn(() => {
    if (activeKey === 'reranker') {
      groundRerankerRef.current?.viewCode?.();
    } else if (activeKey === 'chat') {
      groundLeftRef.current?.viewCode?.();
    }
  });

  const handleToggleCollapse = useMemoizedFn(() => {
    if (activeKey === 'reranker') {
      groundRerankerRef.current?.setCollapse?.();
      return;
    }
    groundLeftRef.current?.setCollapse?.();
  });

  const items: TabsProps['items'] = useMemo(() => {
    return [
      {
        key: 'chat',
        label: 'Chat',
        icon: <MessageOutlined />,
        children: (
          <SingleChat
            active={activeKey === 'chat'}
            loaded={loaded}
            ref={groundLeftRef}
            modelList={modelList}
            refreshModels={fetchModels}
          ></SingleChat>
        )
      },
      {
        key: 'compare',
        label: 'Compare',
        icon: <OneToOneOutlined />,
        children: (
          <MultipleChat
            active={activeKey === 'compare'}
            modelList={modelList}
            loaded={loaded}
            refreshModels={fetchModels}
          />
        )
      }
    ];
  }, [modelList, loaded, activeKey]);

  useEffect(() => {
    if (size.width < breakpoints.lg && !groundLeftRef.current?.collapse) {
      groundLeftRef.current?.setCollapse?.();
    }
  }, [size.width]);

  useEffect(() => {
    mountedRef.current = true;
    fetchModels();

    const handleFocusRefresh = () => {
      if (document.visibilityState === 'visible') {
        fetchModels();
      }
    };

    window.addEventListener('focus', handleFocusRefresh);
    document.addEventListener('visibilitychange', handleFocusRefresh);

    return () => {
      mountedRef.current = false;
      window.removeEventListener('focus', handleFocusRefresh);
      document.removeEventListener('visibilitychange', handleFocusRefresh);
    };
  }, []);

  useHotkeys(
    HotKeys.RIGHT.join(','),
    () => {
      if (activeKey === 'chat') {
        groundLeftRef.current?.setCollapse?.();
      }
    },
    {
      preventDefault: true
    }
  );

  usePageContentStyle({ padding: 0 });

  return (
    <>
      <HeaderLeft>
        <div className="flex items-center">
          <h1 className="ais-page-title">
            {intl.formatMessage({ id: 'menu.playground.chat' })}
          </h1>
          <Segmented
            size="middle"
            className="m-l-24 font-400"
            options={optionsList}
            value={activeKey}
            onChange={(key) => setActiveKey(key)}
          ></Segmented>
        </div>
      </HeaderLeft>
      <HeaderRight>
        <ViewCodeButtons
          handleViewCode={handleViewCode}
          handleToggleCollapse={handleToggleCollapse}
          activeKey={activeKey}
          key="view-code-buttons"
        />
      </HeaderRight>
      <ModelAvailabilityContext.Provider
        value={{
          category: modelCategoriesMap.llm,
          loading: !loaded || manualRefresh,
          failed: listFailed,
          refresh: async () => {
            setManualRefresh(true);
            try {
              await fetchModels({ force: true });
            } finally {
              if (mountedRef.current) setManualRefresh(false);
            }
          }
        }}
      >
        <div className="play-ground">
          <div className="chat">
            <Tabs items={items} activeKey={activeKey}></Tabs>
          </div>
        </div>
      </ModelAvailabilityContext.Provider>
    </>
  );
};

export default Playground;
