import { default as React } from 'react';
import { StatusType } from '../../../lib/types';
export declare const StatusMaps: {
    transitioning: string;
    error: string;
    warning: string;
    success: string;
    inactive: string;
};
type StatusTagProps = {
    style?: React.CSSProperties;
    statusValue: {
        status: StatusType;
        text: string;
        message?: string;
    };
    type?: 'tag' | 'circle';
    /**
     * `filled` — tinted background, no border.
     * `outlined` — transparent background, 1px border in the status colour.
     *
     * Both clear WCAG AA for the tag's 12px label; `outlined` actually measures
     * higher (5.34–6.06:1 against the container, vs 4.60–5.04:1 for `filled`),
     * because there is no tint between the text and the surface. Pick by how much
     * weight the state should carry on the screen it is on, not by contrast.
     */
    variant?: 'filled' | 'outlined';
    download?: {
        percent: number;
    };
    suffix?: React.ReactNode;
    maxTooltipWidth?: number;
    extra?: React.ReactNode;
    actions?: {
        label: string;
        icon?: React.ReactNode;
        key: string;
        onClick?: () => void;
        render?: () => React.ReactNode;
    }[];
};
declare const StatusTag: React.FC<StatusTagProps>;
export default StatusTag;
