import { ReactNode } from 'react';
export interface FilterOption<Value extends string | number> {
    value: Value;
    label: ReactNode;
    disabled?: boolean;
}
export interface FilterOptionGroupProps<Value extends string | number> {
    label: string;
    placeholder?: ReactNode;
    options: FilterOption<Value>[];
    value?: Value;
    onChange: (value: Value | undefined) => void;
    /** Flat options remain the default; compact groups can use BaseSelect. */
    mode?: 'list' | 'select';
}
/** Controlled option presentation, independent of query state and field keys. */
declare const FilterOptionGroup: <Value extends string | number>({ label, placeholder, options, value, onChange, mode }: FilterOptionGroupProps<Value>) => import("react/jsx-runtime").JSX.Element;
export default FilterOptionGroup;
