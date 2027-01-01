import { default as React } from 'react';
interface TagsWrapperProps {
    gap?: number;
    dataList: any[];
    renderTag: (item: any, index?: number) => React.ReactNode;
}
declare const TagsWrapper: React.FC<TagsWrapperProps>;
export default TagsWrapper;
