import { ButtonProps, InputProps, SelectProps, SpaceProps } from 'antd';
import { default as React } from 'react';
export type PageToolsSemanticName = 'root' | 'left' | 'right';
export type PageToolsClassNames = Partial<Record<PageToolsSemanticName, string>>;
export type PageToolsStyles = Partial<Record<PageToolsSemanticName, React.CSSProperties>>;
export type PageToolsProps = {
    left?: React.ReactNode;
    right?: React.ReactNode;
    marginBottom?: number;
    marginTop?: number;
    style?: React.CSSProperties;
    /** Optional semantic slots; defaults preserve existing layouts. */
    classNames?: PageToolsClassNames;
    styles?: PageToolsStyles;
};
export declare const FiltersButton: ({ onClick, onClear, count }: {
    onClick: () => void;
    onClear: () => void;
    count?: number;
}) => import("react/jsx-runtime").JSX.Element;
declare const PageTools: React.FC<PageToolsProps>;
interface ActionItem {
    label: string;
    locale: boolean;
    value: string;
    key: string;
    icon: React.ReactNode;
    [key: string]: any;
}
export interface FilterBarProps {
    classNames?: PageToolsClassNames;
    styles?: PageToolsStyles;
    inputProps?: Omit<InputProps, 'onChange'>;
    selectProps?: Omit<SelectProps, 'onChange' | 'options'>;
    refreshButtonProps?: Omit<ButtonProps, 'onClick'>;
    leftSpaceProps?: SpaceProps;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleSelectChange?: (value: any) => void;
    handleSearch: () => void;
    handleDeleteByBatch?: () => void;
    handleClickPrimary?: (item: any) => void;
    rowSelection?: any;
    actionItems?: ActionItem[];
    selectOptions?: Global.BaseOption<string | number>[];
    showSelect?: boolean;
    buttonText?: string;
    buttonIcon?: React.ReactNode;
    /**
     * Gap to the table below. Defaults to 16 and every page should take that
     * default — 34 call sites used to pass 22, which is off the 4px grid and
     * loosened the one thing that binds the filter row to the table it controls.
     * Only override for a layout that genuinely is not a filter-over-table.
     */
    marginBottom?: number;
    inputHolder?: string;
    selectHolder?: string;
    actionType?: 'dropdown' | 'button';
    showPrimaryButton?: boolean;
    showDeleteButton?: boolean;
    right?: React.ReactNode;
    left?: React.ReactNode;
    filtersButtonProps?: {
        show: boolean;
        count: number;
        onClick: () => void;
        onClear: () => void;
    };
    select?: {
        showSearch?: SelectProps['showSearch'];
    };
    widths?: {
        input?: number;
        select?: number;
    };
}
export declare const FilterBar: React.FC<FilterBarProps>;
export default PageTools;
