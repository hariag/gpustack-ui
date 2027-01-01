export interface AnsiSpan {
    text: string;
    bold?: boolean;
    color?: string;
}
export interface AnsiStyle {
    bold?: boolean;
    color?: string;
}
/**
 * Split one log line into styled spans.
 *
 * Returns null when the line has no ESC and no inherited style, so the viewer
 * can render it as text. Every consumed control sequence is dropped; only SGR
 * color and bold change the spans that follow. Passing `style` carries SGR
 * state across lines, as required by ECMA-48 section 8.3.117, and updates it
 * in place.
 */
export declare function ansiToSpans(input: string, style?: AnsiStyle): AnsiSpan[] | null;
