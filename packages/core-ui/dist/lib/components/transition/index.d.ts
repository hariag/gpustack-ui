interface TransitionWrapProps {
    minHeight?: number;
    header?: React.ReactNode;
    variant?: 'bordered' | 'filled';
    children: React.ReactNode;
    setCollapsed?: (val: boolean) => void;
    ref?: any;
}
declare const TransitionWrapper: React.FC<TransitionWrapProps>;
export default TransitionWrapper;
