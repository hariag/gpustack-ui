import { default as React } from 'react';
interface MoreButtonProps {
    show: boolean;
    loadMore: () => void;
    loading?: boolean;
}
declare const MoreButton: React.FC<MoreButtonProps>;
export default MoreButton;
