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
import GroundDecision from './page';

const PlaygroundDecision: React.FC = () => {
  const groundDecisionRef = useRef<any>(null);
  const availability = usePlaygroundModels(modelCategoriesMap.decision);
  const decisionModelList = availability.items;
  const loaded = !availability.loading;

  useCollapseLayout({
    handler: () => {
      groundDecisionRef.current?.setCollapse?.();
    },
    triggeredRef: groundDecisionRef.current
  });

  const handleViewCode = useMemoizedFn(() => {
    groundDecisionRef.current?.viewCode?.();
  });

  const handleToggleCollapse = useMemoizedFn(() => {
    groundDecisionRef.current?.setCollapse?.();
  });

  useHotkeys(
    HotKeys.RIGHT.join(','),
    () => {
      groundDecisionRef.current?.setCollapse?.();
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
            <GroundDecision
              ref={groundDecisionRef}
              modelList={decisionModelList}
              loaded={loaded}
            ></GroundDecision>
          </div>
        </div>
      </ModelAvailabilityContext.Provider>
    </>
  );
};

export default PlaygroundDecision;
