import { default as React } from 'react';
interface AudioAnimationProps {
    width: number;
    height: number;
    maxWidth?: number;
    scaleFactor?: number;
    maxBarCount?: number;
    amplitude?: number;
    fixedHeight?: boolean;
    analyserData: {
        data: Uint8Array;
        analyser: any;
    };
}
declare const AudioAnimation: React.FC<AudioAnimationProps>;
export default AudioAnimation;
