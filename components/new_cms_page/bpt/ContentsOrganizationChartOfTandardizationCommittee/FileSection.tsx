'use client';

import React, { useState } from 'react';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import GeneralFileInput from '@/components/new_cms/common/input/GeneralFileInput';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';

const FileSection = () => {
    const [editorContent, setEditorContent] = useState('');
    const onEditorContentChange = (value: string) => {
        setEditorContent(value);
    };

    return (
        <div className=" flex w-full flex-col gap-[10px]">
            <SubTitle>TTA 표준화위원회 조직도 파일 관리</SubTitle>
            <div className="flex h-[60px] grow items-center border-t border-[#1e2124] bg-white">
                <div className="flex w-[210px] items-center self-stretch border-b border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">첨부파일</p>
                </div>
                <div className="flex w-full items-center self-stretch border-b border-[#cdd1d0]  pl-6">
                    <GeneralFileInput />
                </div>
            </div>
        </div>
    );
};

export default FileSection;
