import { default as React } from 'react';
interface AlertInfoProps {
    type: 'danger' | 'warning';
    message: string;
    rows?: number;
    icon?: React.ReactNode;
    ellipsis?: boolean;
    style?: React.CSSProperties;
}
declare const AlertInfo: React.FC<AlertInfoProps>;
export default AlertInfo;
