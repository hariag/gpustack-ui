import { default as React } from 'react';
interface UploadImgProps {
    size?: 'small' | 'middle' | 'large';
    height?: number;
    width?: number;
    verifySize?: boolean;
    multiple?: boolean;
    drag?: boolean;
    disabled?: boolean;
    children?: React.ReactNode;
    accept?: string;
    icon?: React.ReactNode;
    title?: React.ReactNode;
    /** Max file size in KB */
    maxSize?: number;
    handleUpdateImgList: (imgList: {
        dataUrl: string;
        uid: number | string;
        rawWidth: number;
        rawHeight: number;
    }[]) => void;
}
declare const UploadImg: React.FC<UploadImgProps>;
export default UploadImg;
