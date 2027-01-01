type MessageType = 'input' | 'select';
declare const useAppUtils: () => {
    getRuleMessage: (type: MessageType | MessageType[], name: string, locale?: boolean) => string;
    showSuccess: (msg?: string) => void;
};
export default useAppUtils;
