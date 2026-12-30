import { createContext, useContext } from 'react';

export type ModelAvailability = {
  category: string;
  loading: boolean;
  failed: boolean;
  refresh: () => void;
};

export const ModelAvailabilityContext = createContext<ModelAvailability | null>(
  null
);
export const useModelAvailability = () => useContext(ModelAvailabilityContext);
