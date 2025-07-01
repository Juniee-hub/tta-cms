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

    return (
        <div className="flex h-full w-full items-center justify-center gap-2.5 self-stretch rounded-[5px] border border-solid border-[#cdd1d0] bg-white px-5">
            <p className="text-[15px] font-medium  text-[#8a949e]">웹 에디터</p>
        </div>
    );
    // return <DEXT5Editor ref={editorRef} id="editor1" width={'100%'} onChange={handleChange} style={{ width: '100%' }} className="w-full" />;
};

export default DextEditor;
