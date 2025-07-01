'use client';

import React, { useState } from 'react';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';

const EditorSection = () => {
    const [editorContent, setEditorContent] = useState('');
    const onEditorContentChange = (value: string) => {
        setEditorContent(value);
    };

    return (
        <div className="mt-[20px] h-[660px] w-full">
            <DextEditor content={editorContent} onChange={onEditorContentChange} />
        </div>
    );
};

export default EditorSection;
