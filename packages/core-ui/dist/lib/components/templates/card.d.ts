import { default as React } from 'react';
interface CardProps {
    'aria-label'?: string;
    'aria-pressed'?: boolean;
    height?: string | number;
    className?: string;
    children?: React.ReactNode;
    clickable?: boolean;
    ghost?: boolean;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    icon?: React.ReactNode;
    active?: boolean;
    hoverable?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}
declare const Card: React.FC<CardProps>;
export default Card;
