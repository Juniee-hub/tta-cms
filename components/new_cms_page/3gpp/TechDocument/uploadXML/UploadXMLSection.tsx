'use client';

import { useState, useRef } from 'react';
import NewCmsIconUploadZip from '@/components/icon/new_cms/icon-upload-zip';
import FormFile from '@/components/new_cms/common/form/FormFile';
import Button from '@/components/ui/new-cms/Button';

const UploadXMLSection = () => {
    const [files, setFiles] = useState<File[]>([]);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        const droppedFiles = e.dataTransfer.files;
        if (droppedFiles && droppedFiles.length > 0) {
            const zipFile = droppedFiles[0];
            if (zipFile.type === 'application/zip' || zipFile.name.endsWith('.zip')) {
                setFiles([...files, zipFile]);
            } else {
                alert('ZIP 파일만 업로드 가능합니다.');
            }
        }
    };

    return (
        <>
            <section className="mt-5 flex flex-[1_0_0] flex-col place-content-center items-center gap-5 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex w-[1512px] flex-col gap-5 rounded-[5px] bg-white p-6">
                    <div
                        className="flex w-full place-content-center items-center gap-6 rounded-[5px] border border-dashed border-[#86AFF9] p-[32px_24px]"
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                    >
                        <NewCmsIconUploadZip />
                        <p className="text-[17px] font-semibold">
                            첨부할 파일을 이곳에 <span className="text-[#0B50D0]">드래그</span>하여 추가할 수 있습니다.
                        </p>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                        <FormFile name="file" accept=".zip" hasDiscription={false} setSelectedFile={setFiles} selectedFile={files} />
                        <Button variant="navy" fontWeight="bold" width="w-[87px]">
                            업로드
                        </Button>
                    </div>
                </div>
                <div className=" place-self-start px-5 text-[15px] font-normal">
                    <li>압축 파일을 드래그&드롭하여 등록해주세요.</li>
                    <li>압축 파일의 구성은 특허청에서 전달 받은 폴더 구조를 벗어나면 안되며, 확장자 ZIP으로 압축하여 등록해주세요.</li>
                    <li>파일 업로드 및 파싱에 다소 시간이 소요 되니 화면을 벗어 나지 마십시오.</li>
                </div>
            </section>
        </>
    );
};

export default UploadXMLSection;
