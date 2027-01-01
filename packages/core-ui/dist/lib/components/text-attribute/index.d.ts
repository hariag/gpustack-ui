import { default as React } from 'react';
type TextAttributeProps = {
    children: React.ReactNode;
    /** Visual style: `filled` (tertiary fill) or `outlined` (secondary border). */
    variant?: 'filled' | 'outlined';
    className?: string;
    style?: React.CSSProperties;
};
/**
 * Subordinate attribute marker that follows a primary text, e.g.
 * `key-name [custom]`. Renders a small, neutral pill (no semantic color) so it
 * reads as an annotation of the preceding text rather than a standalone
 * category tag. Place it directly after the main text; it manages its own
 * leading spacing.
 */
declare const TextAttribute: React.FC<TextAttributeProps>;
export default TextAttribute;
