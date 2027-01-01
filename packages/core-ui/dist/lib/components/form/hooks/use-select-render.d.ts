import { default as React } from 'react';
interface SelectRenderProps {
    maxTagWidth?: number;
    radius?: number | string;
    style?: React.CSSProperties;
    filled?: boolean;
}
export default function useSelectRender(config?: SelectRenderProps): {
    TagRender: (props: any) => import("react/jsx-runtime").JSX.Element;
};
export {};
