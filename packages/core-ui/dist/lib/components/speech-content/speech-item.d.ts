import { default as React } from 'react';
interface SpeechContentProps {
    ref?: any;
    prompt: string;
    autoplay: boolean;
    voice: string;
    format: string;
    speed: number;
    audioUrl: string;
    onPlay?: () => void;
    onPause?: () => void;
    /**
     * State and controls of a stream played by the caller's own player instead of
     * by an audio element. `duration` stays 0 until generation ends — seeking and
     * downloading unlock at that point, pause / resume works throughout.
     */
    streamPlayer?: {
        isPlaying?: boolean;
        currentTime?: number;
        duration?: number;
        downloadUrl?: string;
        onSeek?: (position: number) => void;
    };
    analyserData?: {
        data: Uint8Array;
        analyser: any;
    };
}
declare const SpeechItem: React.FC<SpeechContentProps>;
export default SpeechItem;
