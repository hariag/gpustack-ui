declare const useDownloadLogs: () => {
    onDownloadLog: (params: {
        url: string;
        name: string;
    }) => Promise<void>;
    contextHolder: import('react').ReactElement<unknown, string | import('react').JSXElementConstructor<any>>;
};
export default useDownloadLogs;
