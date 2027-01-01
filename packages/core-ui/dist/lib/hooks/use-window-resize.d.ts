export default function useWindowResize(): {
    size: {
        width: number;
        height: number;
    };
    isMobile: boolean;
    isTablet: boolean;
    isDesktop: boolean;
    currentPoint: string;
};
