import { default as React } from 'react';
export interface CardRadioOption<T extends string | number = string> {
    label: React.ReactNode;
    value: T;
    description?: React.ReactNode;
    disabled?: boolean;
    badge?: React.ReactNode;
}
export type CardRadioSlot = 'root' | 'card' | 'radio' | 'content' | 'title' | 'description' | 'badge';
export interface CardRadioGroupProps<T extends string | number = string> {
    value?: T;
    onChange?: (value: T) => void;
    options?: CardRadioOption<T>[];
    disabled?: boolean;
    columns?: number;
    ghost?: boolean;
    className?: string;
    styles?: Partial<Record<CardRadioSlot, React.CSSProperties>>;
    classNames?: Partial<Record<CardRadioSlot, string>>;
}
declare function CardRadioGroup<T extends string | number = string>(props: CardRadioGroupProps<T>): import("react/jsx-runtime").JSX.Element;
export default CardRadioGroup;
