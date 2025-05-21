export {};

declare global {
    interface Window {
        dext5editor: {
            getBodyValue: (id: string) => string;
            setBodyValue: (id: string, content: string) => void;
            resizeEditor: (id: string) => void;
        };
    }
}
