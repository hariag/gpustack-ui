import { PaginationProps } from 'antd';
import { RefObject } from 'react';
/**
 * Mirrors antd `Pagination`'s `hideOnSinglePage` visibility rule so an empty
 * wrapper is never portaled into the layout footer slot (which relies on
 * `:empty` to collapse cleanly).
 */
export declare function isPaginationHidden(pagination?: PaginationProps): boolean;
/**
 * Checks whether a table element is mounted inside the optional `scope`
 * container (excluding detached overlays like Modals/Drawers) and is not
 * hidden by an ancestor such as an inactive Ant Design tab pane.
 */
export declare function isElementVisibleInScope(el: HTMLElement | null, scope?: HTMLElement | null): boolean;
export declare function useStickyPagination({ containerRef, enabled, pagination }: {
    containerRef: RefObject<HTMLDivElement | null>;
    enabled: boolean;
    pagination?: PaginationProps;
}): {
    hidden: boolean;
    portalTarget: HTMLElement | null;
};
