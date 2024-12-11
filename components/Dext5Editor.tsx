import { useEffect, useRef } from 'react';

const Dext5Editor = ({ editorName, initialContent }) => {
    const editorInitialized = useRef(false);

    useEffect(() => {
        if (!editorInitialized.current && typeof window !== 'undefined') {
            // Dynamically load the DEXT5Editor script
            const script = document.createElement('script');
            script.src = '/dext5editor/js/dext5editor.js'; // Path to DEXT5Editor in the public folder
            script.onload = () => {
                // Initialize DEXT5Editor
                if (!(window as any).Dext5editor.getInstance || !(window as any).Dext5editor.getInstance(editorName)) {
                    new (window as any).Dext5editor(editorName);
                    if (initialContent) {
                        (window as any).Dext5editor.setContent(editorName, initialContent);
                    }
                } else {
                    console.warn(`Editor "${editorName}" is already initialized.`);
                }
            };
            document.body.appendChild(script);
            editorInitialized.current = true;
        }
    }, [editorName, initialContent]);

    return (
        <div>
            {/* Container for the editor */}
            <div id={editorName} style={{ minHeight: '300px' }}></div>
        </div>
    );
};

export default Dext5Editor;
