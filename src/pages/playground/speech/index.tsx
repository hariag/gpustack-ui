import breakpoints from '@/config/breakpoints';
import HotKeys from '@/config/hotkeys';
import { modelCategoriesMap } from '@/pages/llmodels/config';
import { AudioOutlined } from '@ant-design/icons';
import { IconFont, useWindowResize } from '@tokenflash/core-ui';
import { useIntl, useSearchParams } from '@umijs/max';
import useMemoizedFn from 'ahooks/lib/useMemoizedFn';
import { Segmented, Tabs, TabsProps } from 'antd';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import {
  HeaderLeft,
  HeaderRight,
  usePageContentStyle
} from '../../_components/page-box';
import ViewCodeButtons from '../components/view-code-buttons';
import { ModelAvailabilityContext } from '../config/model-availability';
import { usePlaygroundModels } from '../hooks/use-playground-models';
import '../style/play-ground.less';
import GroundSTT from './stt';
import GroundTTS from './tts';

const TabsValueMap = {
  Tab1: 'tts',
  Tab2: 'stt',
  tts: 'tts',
  stt: 'stt'
};

const Playground: React.FC = () => {
  const intl = useIntl();
  const [searchParams] = useSearchParams();
  const modelType = searchParams.get('type') || '';
  const { size } = useWindowResize();
  const initialTab =
    modelType === TabsValueMap.Tab2 ? TabsValueMap.Tab2 : TabsValueMap.Tab1;
  const [activeKey, setActiveKey] = useState(initialTab);
  useEffect(() => {
    setActiveKey(initialTab);
  }, [initialTab, searchParams]);
  const groundTabRef1 = useRef<any>(null);
  const groundTabRef2 = useRef<any>(null);
  const speechOutput = usePlaygroundModels(modelCategoriesMap.text_to_speech);
  const speechInput = usePlaygroundModels(modelCategoriesMap.speech_to_text);
  const textToSpeechModels = speechOutput.items;
  const speechModelList = speechInput.items;
  const availability =
    activeKey === TabsValueMap.Tab1 ? speechOutput : speechInput;

  const optionsList = useMemo(() => {
    return [
      {
        label: intl.formatMessage({ id: 'playground.audio.texttospeech' }),
        value: TabsValueMap.Tab1,
        icon: <IconFont type={'icon-audio'}></IconFont>
      },
      {
        label: intl.formatMessage({ id: 'playground.audio.speechtotext' }),
        value: TabsValueMap.Tab2,
        icon: <AudioOutlined />
      }
    ];
  }, [intl]);

  const handleViewCode = useMemoizedFn(() => {
    if (activeKey === TabsValueMap.Tab1) {
      groundTabRef1.current?.viewCode?.();
    } else if (activeKey === TabsValueMap.Tab2) {
      groundTabRef2.current?.viewCode?.();
    }
  });

  const handleToggleCollapse = useMemoizedFn(() => {
    if (activeKey === TabsValueMap.Tab1) {
      groundTabRef1.current?.setCollapse?.();
      return;
    }
    groundTabRef2.current?.setCollapse?.();
  });

  const items: TabsProps['items'] = useMemo(() => {
    return [
      {
        key: 'tts',
        label: 'TTS',
        children: (
          <GroundTTS
            active={activeKey === TabsValueMap.Tab1}
            ref={groundTabRef1}
            modelList={textToSpeechModels}
            asrModel={
              speechModelList.find((item) => /paraformer/i.test(item.value))
                ?.value || speechModelList[0]?.value
            }
          ></GroundTTS>
        )
      },
      {
        key: 'stt',
        label: 'Realtime',
        children: (
          <GroundSTT
            active={activeKey === TabsValueMap.Tab2}
            modelList={speechModelList}
            ref={groundTabRef2}
          />
        )
      }
    ];
  }, [textToSpeechModels, speechModelList, activeKey]);

  useEffect(() => {
    if (size.width < breakpoints.lg) {
      if (!groundTabRef1.current?.collapse) {
        groundTabRef1.current?.setCollapse?.();
      }
      if (!groundTabRef2.current?.collapse) {
        groundTabRef2.current?.setCollapse?.();
      }
    }
  }, [size.width, activeKey]);

  useHotkeys(HotKeys.RIGHT.join(','), handleToggleCollapse, {
    preventDefault: true
  });

  usePageContentStyle({ padding: 0 });

  return (
    <>
      <HeaderLeft>
        <div className="flex items-center">
          <h1 className="ais-page-title">
            {intl.formatMessage({ id: 'menu.playground.speech' })}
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
          activeKey=""
          handleViewCode={handleViewCode}
          handleToggleCollapse={handleToggleCollapse}
          key="view-code-buttons"
        ></ViewCodeButtons>
      </HeaderRight>
      <ModelAvailabilityContext.Provider value={availability}>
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
