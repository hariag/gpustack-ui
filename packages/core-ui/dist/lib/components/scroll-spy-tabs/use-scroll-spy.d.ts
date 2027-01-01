import { RefObject } from 'react';
export declare const DEFAULT_ACTIVATION_EPSILON = 8;
export declare const DEFAULT_BOTTOM_THRESHOLD = 4;
export declare const DEFAULT_BASE_TRIGGER_DISTANCE = 16;
export declare const DEFAULT_MAX_TRIGGER_DISTANCE = 180;
export declare const DEFAULT_TRIGGER_VIEWPORT_RATIO = 0.28;
export declare const DEFAULT_RAMP_SCROLL_DISTANCE = 150;
export declare const DEFAULT_SCROLL_SYNC_DEBOUNCE_MS = 100;
export interface SegmentAnchorOption {
    value: string;
    field: string;
}
export interface ResolveActiveSegmentParams {
    container: HTMLElement;
    viewport: HTMLElement;
    headerEl?: HTMLElement | null;
    segmentOptions: SegmentAnchorOption[];
    segmentedTopTop?: number;
    epsilon?: number;
    bottomThreshold?: number;
    baseTriggerDistance?: number;
    maxTriggerDistance?: number;
    triggerViewportRatio?: number;
    rampScrollDistance?: number;
    anchorCache?: Map<string, HTMLElement>;
}
/**
 * Resolves the element whose top coordinate represents a section start.
 * For sections inside an antd CollapsePanel, returns its `.ant-collapse-header`
 * so all forms measure consistently from the section title.
 */
export declare const resolveAnchorElement: (container: HTMLElement, field: string, anchorCache?: Map<string, HTMLElement>) => HTMLElement | null;
export declare const resolveActiveSegment: ({ container, viewport, headerEl, segmentOptions, segmentedTopTop, epsilon, bottomThreshold, baseTriggerDistance, maxTriggerDistance, triggerViewportRatio, rampScrollDistance, anchorCache }: ResolveActiveSegmentParams) => string | null;
export interface UseScrollSpyParams {
    enabled: boolean;
    containerRef: RefObject<HTMLDivElement>;
    headerRef?: RefObject<HTMLDivElement>;
    viewportElement?: HTMLElement | null;
    segmentOptions: SegmentAnchorOption[];
    segmentedTop: {
        top: number;
        offsetTop: number;
    };
    activeTarget: string;
    onSyncTarget: (target: string) => void;
}
export default function useScrollSpy({ enabled, containerRef, headerRef, viewportElement, segmentOptions, segmentedTop, activeTarget, onSyncTarget }: UseScrollSpyParams): {
    lockForNavigation: (this: unknown, target: string) => void;
    notifyScrollCommit: (this: unknown, args_0: {
        target: string;
        expectedTop: number;
        viewport: HTMLElement;
    }) => void;
    notifyScrollAbort: (this: unknown, args_0: {
        target: string;
    }) => void;
    pinTarget: (this: unknown, target: string) => void;
    releaseLock: (this: unknown) => void;
};
