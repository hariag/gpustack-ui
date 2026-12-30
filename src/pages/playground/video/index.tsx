import HotKeys from '@/config/hotkeys';
import { modelCategoriesMap } from '@/pages/llmodels/config';
import useMemoizedFn from 'ahooks/lib/useMemoizedFn';
import { useRef } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { HeaderRight, usePageContentStyle } from '../../_components/page-box';
import ViewCodeButtons from '../components/view-code-buttons';
import { ModelAvailabilityContext } from '../config/model-availability';
import useCollapseLayout from '../hooks/use-collapse-layout';
import { usePlaygroundModels } from '../hooks/use-playground-models';
import '../style/play-ground.less';
import GroundVideo from './page';

const PlaygroundRerank: React.FC = () => {
  const groundVideoRef = useRef<any>(null);
  const availability = usePlaygroundModels(modelCategoriesMap.video);
  const modelList = availability.items;
  const loaded = !availability.loading;

  useCollapseLayout({
    handler: () => {
      groundVideoRef.current?.setCollapse?.();
    },
    triggeredRef: groundVideoRef.current
  });

  const handleViewCode = useMemoizedFn(() => {
    groundVideoRef.current?.viewCode?.();
  });

  const handleToggleCollapse = useMemoizedFn(() => {
    groundVideoRef.current?.setCollapse?.();
  });

  useHotkeys(
    HotKeys.RIGHT.join(','),
    () => {
      groundVideoRef.current?.setCollapse?.();
    },
    {
      preventDefault: true
    }
  );

  usePageContentStyle({ padding: 0 });

  return (
    <>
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
            <GroundVideo
              ref={groundVideoRef}
              modelList={modelList}
              loaded={loaded}
            ></GroundVideo>
          </div>
        </div>
      </ModelAvailabilityContext.Provider>
    </>
  );
};

export default PlaygroundRerank;
