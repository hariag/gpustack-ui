import { default as React } from 'react';
interface AudioPlayerProps {
    autoplay?: boolean;
    url: string;
    speed?: number;
    ref?: any;
    name: string;
    height?: number;
    width?: number;
    duration?: number;
    extra?: React.ReactNode;
}
declare const AudioPlayer: React.FC<AudioPlayerProps>;
export default AudioPlayer;
