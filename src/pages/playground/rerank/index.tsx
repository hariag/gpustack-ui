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
import GroundReranker from './page';

const PlaygroundRerank: React.FC = () => {
  const groundRerankerRef = useRef<any>(null);
  const availability = usePlaygroundModels(modelCategoriesMap.reranker);
  const rerankerModelList = availability.items;
  const loaded = !availability.loading;

  useCollapseLayout({
    handler: () => {
      groundRerankerRef.current?.setCollapse?.();
    },
    triggeredRef: groundRerankerRef.current
  });

  const handleViewCode = useMemoizedFn(() => {
    groundRerankerRef.current?.viewCode?.();
  });

  const handleToggleCollapse = useMemoizedFn(() => {
    groundRerankerRef.current?.setCollapse?.();
  });

  useHotkeys(
    HotKeys.RIGHT.join(','),
    () => {
      groundRerankerRef.current?.setCollapse?.();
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
            <GroundReranker
              ref={groundRerankerRef}
              modelList={rerankerModelList}
              loaded={loaded}
            ></GroundReranker>
          </div>
        </div>
      </ModelAvailabilityContext.Provider>
    </>
  );
};

export default PlaygroundRerank;
