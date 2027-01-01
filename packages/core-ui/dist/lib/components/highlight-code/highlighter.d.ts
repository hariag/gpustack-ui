import { HLJSApi } from 'highlight.js';
/**
 * The core build with the common language set registered.
 *
 * Registration is deliberately deferred to first call rather than run at
 * module scope: `registerLanguage` is a side effect, and a side-effectful
 * module body would stop consumers' bundlers from tree-shaking these languages
 * out of apps that never render a code block.
 */
export declare const getCommonHighlighter: () => HLJSApi;
/** The full build, or `null` while it has not been loaded. */
export declare const getFullHighlighter: () => HLJSApi | null;
/** Loads the full build once, shared across every mounted code block. */
export declare const loadFullHighlighter: () => Promise<HLJSApi>;
/**
 * Warns once per language name.
 *
 * Streaming markdown re-renders on every token, so a fence being typed out
 * (```b -> ```ba -> ```bas -> ```bash) walks through a series of unresolvable
 * prefixes — each one on every frame. Deduping keeps that from flooding the
 * console on a chat page.
 */
export declare const warnUnknownLanguage: (lang: string) => void;
