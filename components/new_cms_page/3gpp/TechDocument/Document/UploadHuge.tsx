'use client';
import React, { useEffect } from 'react';

type Props = {
    onClose: () => void;
};

const UploadHuge = ({ onClose }: Props) => {
    useEffect(() => {
        const handleKeyPress = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                console.log('ESC key pressed');
                // Add your ESC key handling logic here
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyPress);

        return () => {
            document.removeEventListener('keydown', handleKeyPress);
        };
    }, [onClose]);

    return <section>UploadHuge</section>;
};

export default UploadHuge;
