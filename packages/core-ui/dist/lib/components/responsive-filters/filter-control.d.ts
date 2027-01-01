import { FilterRenderContext, ResponsiveFilterConfig } from './types';
declare const FilterControl: <Values extends object>({ filter, context }: {
    filter: ResponsiveFilterConfig<Values>;
    context: FilterRenderContext<Values>;
}) => string | number | boolean | Iterable<import('react').ReactNode> | import("react/jsx-runtime").JSX.Element | null | undefined;
export default FilterControl;
