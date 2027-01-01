import { DrawerProps } from 'antd';
export type GSDrawerProps = DrawerProps & {
    /**
     * Renders the drawer as a floating surface inset 8px from viewport edges.
     * Defaults to true; set to false for a flush docked drawer.
     */
    floating?: boolean;
};
/**
 * use ColumnWrapper to wrap content in Drawer with scroller
 * @param props
 * @returns
 */
declare const GSDrawer: (props: GSDrawerProps) => import("react/jsx-runtime").JSX.Element;
export default GSDrawer;
