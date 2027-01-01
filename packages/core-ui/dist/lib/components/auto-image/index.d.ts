import { ImageProps } from 'antd';
import { default as React } from 'react';
declare const AutoImage: React.FC<ImageProps & {
    height: number | string;
    width?: number | string;
    autoSize?: boolean;
    preview?: boolean;
    onLoad?: () => void;
}>;
export default AutoImage;
