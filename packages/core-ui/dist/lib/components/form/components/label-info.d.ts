import { default as React } from 'react';
interface NoteInfoProps {
    required?: boolean;
    label: React.ReactNode;
    description?: React.ReactNode;
    labelExtra?: React.ReactNode;
}
declare const NoteInfo: React.FC<NoteInfoProps>;
export default NoteInfo;
