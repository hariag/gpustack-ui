import { default as React } from 'react';
interface CollapseProps {
    open: boolean;
    children: React.ReactNode;
    duration?: number;
    minHeight?: number;
}
export default function Collapse({ open, children, minHeight, duration }: CollapseProps): import("react/jsx-runtime").JSX.Element;
export {};
