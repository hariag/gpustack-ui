export interface ImageURLInputProps {
    /** Whether the invalid-url tooltip / error state is shown */
    open?: boolean;
    inputProps?: Record<string, any>;
    /** Commit the typed url (fired on blur and on Enter) */
    onSubmit: (e: any) => void;
    /** Discard the url input */
    onClose: (e?: any) => void;
    onEscape: (e: any) => void;
}
declare const ImageURLInput: import('react').ForwardRefExoticComponent<ImageURLInputProps & import('react').RefAttributes<any>>;
export default ImageURLInput;
