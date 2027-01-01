import { ResponsiveFilterConfig } from './types';
export declare const isFilterActive: <Values extends object>(filter: ResponsiveFilterConfig<Values>, values: NoInfer<Values>) => boolean;
export declare const getFilterClearPatch: <Values extends object>(filters: ResponsiveFilterConfig<Values>[]) => Partial<Values>;
