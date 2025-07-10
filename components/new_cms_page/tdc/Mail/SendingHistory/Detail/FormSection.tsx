'use client';

import FormImgFile from '@/components/new_cms/common/form/FormImgFile';
import { useState } from 'react';

const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });

const mockData = {
    receiver: '수신인',
    category: '구분',
    number: '문의번호',
    sendDate: 'YYYY-MM-DD HH:MM:DD',
    title: '제목명',
    content: '내용',
    file: mockFile,
};

type RowType = {
    label: string;
    height?: string;
};

const rows: Record<keyof typeof mockData, RowType> = {
    receiver: { label: '수신인' },
    category: { label: '구분' },
    number: { label: '문의번호' },
    sendDate: { label: '발신일' },
    title: { label: '제목' },
    content: { label: '내용', height: 'h-[200px]' },
    file: { label: '첨부파일' },
};

const FormSection = () => {
    const [file, setFile] = useState<File>(mockData.file as File);
    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]">
            <section className="flex w-full flex-col">
                {Object.entries(rows).map(([key, { label, height }]) => (
                    <div key={key} className={`flex items-center border-b border-[#CDD1D0] *:pl-6`}>
                        <h3 className={`${height ?? 'h-16'} w-[210px] content-center bg-[#ECF2FE] font-semibold`}>{label}</h3>
                        {key == 'file' ? (
                            <FormImgFile
                                name="file"
                                hasDiscription={false}
                                isPreview={false}
                                selectedFile={file}
                                isDownload
                                onlyDownload
                                onChange={(file) => {
                                    setFile(file as File);
                                    console.log(file);
                                }}
                            />
                        ) : (
                            <p className="flex flex-1">{mockData[key as keyof typeof mockData] as string}</p>
                        )}
                    </div>
                ))}
            </section>
        </form>
    );
};

export default FormSection;
