'use client';

import { useState } from 'react';
import TextInput from '@/components/new_cms/common/input/TextInput';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';
import MultiFileInput from '@/components/new_cms/common/input/MultipleFileInput';

const TableSection = () => {
    const [title, setTitle] = useState(``);
    const [writer, setWriter] = useState(``);

    return (
        <section className="mt-6 flex flex-col  self-stretch border-t border-[#1e2124]">
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">템플릿 제목</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <TextInput value={title} setValue={setTitle} />
                </div>
            </div>
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">작성자</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <p className="text-[15px] font-medium  text-[#1e2124]">txt</p>
                </div>
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">등록일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <p className="text-[15px] font-medium  text-[#1e2124]">txt</p>
                </div>
            </div>
            <div className="flex h-[220px] border-b border-[#cdd1d0]">
                <div className="flex h-full w-[210px] min-w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">내용</p>
                </div>
                <div className="flex w-full grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5 ">
                    <DextEditor />
                </div>
            </div>{' '}
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">첨부파일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <MultiFileInput />
                </div>
            </div>
        </section>
    );
};

export default TableSection;
