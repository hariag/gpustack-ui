export interface TerminalModalProps {
    terminals: {
        url: string;
        name: string;
    }[];
    open: boolean;
    onClose: () => void;
    currentActive?: string;
}
declare const TerminalModal: React.FC<TerminalModalProps>;
export default TerminalModal;
