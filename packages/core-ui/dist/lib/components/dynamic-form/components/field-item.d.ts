import { default as React } from 'react';
import { default as ComponentsMap } from '../../../../lib/components/form/config/components';
import { SealFormItemProps } from '../../../../lib/components/form/types';
interface FieldItemProps extends SealFormItemProps {
    widget: keyof typeof ComponentsMap;
    name: string;
}
declare const FieldItem: React.FC<FieldItemProps>;
export default FieldItem;
