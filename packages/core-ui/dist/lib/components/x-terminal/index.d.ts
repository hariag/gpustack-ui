import { default as React } from 'react';
interface XTerminalProps {
    height: number;
    url: string;
    theme?: 'light' | 'dark' | 'realDark';
}
declare const XTerminal: React.FC<XTerminalProps>;
export default XTerminal;
