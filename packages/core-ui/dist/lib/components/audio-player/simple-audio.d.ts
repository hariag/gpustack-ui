import { default as React } from 'react';
type ActionItem = 'download' | 'delete' | 'speed';
interface AudioPlayerProps {
    autoplay?: boolean;
    url: string;
    speed?: number;
    ref?: any;
    name: string;
    height?: number;
    width?: number;
    duration?: number;
    actions?: ActionItem[];
    onDelete?: () => void;
}
declare const _default: React.NamedExoticComponent<AudioPlayerProps>;
export default _default;
