import { SearchProps } from 'antd/es/input/Search';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealInputSearch: React.FC<SearchProps & SealFormItemProps & {
    alwaysFocus?: boolean;
}>;
export default SealInputSearch;
