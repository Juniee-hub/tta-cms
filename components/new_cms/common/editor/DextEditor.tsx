'use client';

import React, { useEffect, useRef } from 'react';
import { DEXT5Editor } from 'dext5editor-react';

interface Props {
    content?: string;
    onChange?: (value: string) => void;
}

const DextEditor = ({ content = '', onChange }: Props) => {
    const editorRef = useRef<any>(null);

    useEffect(() => {
        // 초기값 설정
        if (editorRef.current && content) {
            window.dext5editor?.setBodyValue('editor1', content);
        }
    }, [content]);

    const handleChange = () => {
        const value = window.dext5editor?.getBodyValue('editor1');
        if (onChange) onChange(value);
    };

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setTimeout(() => {
                window.dext5editor?.resizeEditor('editor1');
            }, 500);
        }
    }, []);

    return <DEXT5Editor ref={editorRef} id="editor1" width={'100%'} onChange={handleChange} style={{ width: '100%' }} className="w-full" />;
};

export default DextEditor;
