import { createContext, type ReactNode } from 'react';
import type { ToolCallItem } from '../../config/types';

// Only a single chat that explicitly offered a search to the model provides
// this callback. A custom function or a compare panel never gets network access.
export const SearchContext = createContext<{
  name: string;
  render: (call: ToolCallItem, fill: (value: string) => void) => ReactNode;
} | null>(null);
