export default function useDownloadStream(): {
    downloadStream: (props: {
        data?: any;
        url: string;
        params?: any;
        signal?: AbortSignal;
        method?: string;
        headers?: any;
        filename?: string;
        downloadNotification?: (data: any) => void;
    }) => Promise<void>;
};
