export type HeaderSlotContextValue = {
    leftEl: HTMLElement | null;
    rightEl: HTMLElement | null;
    /** Optional layout-owned footer target below the scrollable content area. */
    footerEl?: HTMLElement | null;
    /**
     * Optional scrollable content element that owns `footerEl`. Used by table
     * sticky pagination to scope portals to tables mounted inside the main
     * content area rather than detached overlays such as Modals or Drawers.
     */
    contentEl?: HTMLElement | null;
    setContentStyle: (style: React.CSSProperties | undefined) => () => void;
    registerSlot: (slot: 'left' | 'right') => () => void;
};
export declare const HeaderSlotContext: import('react').Context<HeaderSlotContextValue | null>;
export declare const HeaderLeft: React.FC<{
    children: React.ReactNode;
}>;
export declare const HeaderRight: React.FC<{
    children: React.ReactNode;
}>;
export declare const usePageContentStyle: (style?: React.CSSProperties) => void;
