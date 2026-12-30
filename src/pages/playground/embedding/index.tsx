import HotKeys from '@/config/hotkeys';
import { modelCategoriesMap } from '@/pages/llmodels/config';
import { useMemoizedFn } from 'ahooks';
import { useRef } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { HeaderRight, usePageContentStyle } from '../../_components/page-box';
import ViewCodeButtons from '../components/view-code-buttons';
import { ModelAvailabilityContext } from '../config/model-availability';
import useCollapseLayout from '../hooks/use-collapse-layout';
import { usePlaygroundModels } from '../hooks/use-playground-models';
import '../style/play-ground.less';
import GroundEmbedding from './page';

const PlaygroundEmbedding: React.FC = () => {
  const groundLeftRef = useRef<any>(null);
  const availability = usePlaygroundModels(modelCategoriesMap.embedding);
  const modelList = availability.items;
  const loaded = !availability.loading;

  useCollapseLayout({
    handler: () => {
      groundLeftRef.current?.setCollapse?.();
      groundLeftRef.current?.calculateNewMaxFromBoundary?.(500, 300);
    },
    triggeredRef: groundLeftRef.current
  });

  const handleViewCode = useMemoizedFn(() => {
    groundLeftRef.current?.viewCode?.();
  });
  const handleToggleCollapse = useMemoizedFn(() => {
    groundLeftRef.current?.setCollapse?.();
  });

  useHotkeys(
    HotKeys.RIGHT.join(','),
    () => {
      groundLeftRef.current?.setCollapse?.();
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
        />
      </HeaderRight>
      <ModelAvailabilityContext.Provider value={availability}>
        <div className="play-ground">
          <div className="chat">
            <GroundEmbedding
              ref={groundLeftRef}
              modelList={modelList}
              loaded={loaded}
            ></GroundEmbedding>
          </div>
        </div>
      </ModelAvailabilityContext.Provider>
    </>
  );
};

export default PlaygroundEmbedding;
