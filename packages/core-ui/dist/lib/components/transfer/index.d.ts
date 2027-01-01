import { TransferProps } from 'antd';
type TransferKey = string | number | bigint;
interface TransferInnerProps extends TransferProps {
    total?: number;
    perPage?: number;
    onPageChange?: (page: number, perPage?: number) => void;
    dataSource?: Array<{
        key: TransferKey;
        title: string;
    }>;
    targetKeys?: TransferKey[];
}
declare const TransferInner: React.FC<TransferInnerProps>;
export default TransferInner;
