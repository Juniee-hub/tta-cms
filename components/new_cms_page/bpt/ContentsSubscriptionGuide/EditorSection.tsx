'use client';

import React, { useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';

const EditorSection = () => {
    const [editorContent, setEditorContent] = useState('');
    const onEditorContentChange = (value: string) => {
        setEditorContent(value);
    };

    return (
        <div className=" flex w-full flex-col gap-[10px]">
            <SubTitle>사업참가 가입안내</SubTitle>
            <div className="h-[660px]">
                <DextEditor content={editorContent} onChange={onEditorContentChange} />
            </div>
        </div>
    );
};

export default EditorSection;
