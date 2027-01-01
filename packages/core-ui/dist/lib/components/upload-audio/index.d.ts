import { default as React } from 'react';
interface UploadAudioProps {
    accept?: string;
    maxCount?: number;
    type?: 'text' | 'primary' | 'default';
    icon?: React.ReactNode;
    size?: 'small' | 'middle' | 'large';
    shape?: 'circle' | 'round' | 'default';
    maxFileSize?: number;
    onChange?: (data: {
        file: any;
        fileList: any[];
    }) => void;
}
declare const UploadAudio: React.FC<UploadAudioProps>;
export default UploadAudio;
