import { default as React } from 'react';
export type SubDrawerProps = {
    title: React.ReactNode;
    open: boolean;
    onCancel?: () => void;
    children?: React.ReactNode;
    onSubmit?: () => void;
    footer?: React.ReactNode;
    subTitle?: React.ReactNode;
    width?: number | string;
    className?: string;
    style?: React.CSSProperties;
    maskClosable?: boolean;
    /**
     * Renders the sub-drawer as a floating surface inset 8px from viewport edges.
     * Defaults to true; set to false for a flush docked sub-drawer.
     */
    floating?: boolean;
    getContainer: () => HTMLElement | null | undefined;
    styles?: {
        mask?: React.CSSProperties;
        overlay?: React.CSSProperties;
        header?: React.CSSProperties;
        title?: React.CSSProperties;
        subTitle?: React.CSSProperties;
        container?: React.CSSProperties;
    };
};
declare const SubDrawer: React.FC<SubDrawerProps>;
export default SubDrawer;
