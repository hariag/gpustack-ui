import { ResizableProps } from 're-resizable';
import { default as React } from 'react';
declare const ResizePanel: React.FC<React.PropsWithChildren<ResizableProps & {
    ref?: any;
    defaultHeight?: number;
    defaultWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    onReSize?: (e: MouseEvent | TouchEvent, dir: any, refToElement: HTMLElement) => void;
    onReSizeStop?: (e: MouseEvent | TouchEvent, dir: any, refToElement: HTMLElement, delta: {
        width: number;
        height: number;
    }) => void;
}>>;
export default ResizePanel;
