import { default as React } from 'react';
interface SimpleOverlayProps {
    height?: string | number;
    children?: React.ReactNode;
    style?: React.CSSProperties;
    onScrollEnd?: (e: React.UIEvent<HTMLDivElement>) => void;
    disableTrigger?: boolean;
}
declare const SimpleOverlay: React.FC<SimpleOverlayProps>;
export default SimpleOverlay;
