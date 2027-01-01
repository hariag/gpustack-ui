import { default as React } from 'react';
import { OverlayScrollerOptions } from '../overlay-scroller';
interface AlertInfoProps {
    type: Global.MessageType;
    message: React.ReactNode;
    rows?: number;
    icon?: React.ReactNode;
    ellipsis?: boolean;
    style?: React.CSSProperties;
    contentStyle?: React.CSSProperties;
    title?: React.ReactNode;
    maxHeight?: number;
    overlayScrollerProps?: OverlayScrollerOptions;
}
declare const AlertBlockInfo: React.FC<AlertInfoProps>;
export default AlertBlockInfo;
