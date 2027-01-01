import { default as React } from 'react';
export interface UploadImageButtonProps {
    size?: 'small' | 'middle' | 'large';
    onOpenChange?: (open: boolean) => void;
    /** Receives images selected through the file picker */
    onUpdateImgList: (list: {
        uid: number | string;
        dataUrl: string;
    }[]) => void;
    /** Switch the consumer into "add image from url" mode */
    onAddFromUrl: () => void;
}
declare const UploadImageButton: React.FC<UploadImageButtonProps>;
export default UploadImageButton;
