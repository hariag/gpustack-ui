import { default as React } from 'react';
import { TerminalProps } from './types';
export interface TerminalTabsProps {
    terminals: TerminalProps[];
    currentActive?: string;
    onClose: () => void;
}
declare const TerminalTabs: React.FC<TerminalTabsProps>;
export default TerminalTabs;
