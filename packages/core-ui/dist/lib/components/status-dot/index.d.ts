import { default as React } from 'react';
import { StatusType } from '../../../lib/types';
type StatusDotProps = {
    statusValue: {
        status: StatusType;
        text: string;
    };
    message?: React.ReactNode;
    /** Replaces the default dot or warning icon. */
    icon?: React.ReactNode;
    style?: React.CSSProperties;
    /** Slot styles. `root` takes precedence over `style`. */
    styles?: {
        root?: React.CSSProperties;
        icon?: React.CSSProperties;
        text?: React.CSSProperties;
    };
};
declare const StatusDot: React.FC<StatusDotProps>;
export default StatusDot;
