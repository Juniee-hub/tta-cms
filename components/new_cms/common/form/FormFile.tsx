// 다중 파일, formimgfile 단일 파일로 변경 예정
// 현재는 둘다 이미지 프리뷰 처리가 되어있으니 전체적으로 보면서 파일만 변경 필요 싱글, 멀티 둘다 받는건 필요할테니 ? 
'use client';

import Image from 'next/image';
import React, { useRef, useState, useEffect } from 'react';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    name: string;
    accept?: string;
    onChange?: (files: File[]) => void;
    hasDiscription?: boolean;
    isPreview?: boolean;
    isDisabled?: boolean;
    isDownload?: boolean;
    selectedFile?: File[];
    setSelectedFile?: (files: File[]) => void;
}

const FormFile = ({ name, accept = '.gif, .png, .jpg, .pdf', onChange, hasDiscription = true, isDisabled = false, isDownload = false, isPreview = false, selectedFile, setSelectedFile }: Props) => {
    const [files, setFiles] = useState<File[]>(selectedFile || []);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files;
        if (!selectedFiles) return;

        const fileArray = Array.from(selectedFiles);
        const newFiles = [...files, ...fileArray].filter((file, index, self) => index === self.findIndex((f) => f.name === file.name && f.size === file.size));

        setSelectedFile?.(newFiles);
        setFiles(newFiles);
        onChange?.(newFiles);
    };

    const handleRemoveFile = (fileName: string) => {
        const updatedFiles = files.filter((file) => file.name !== fileName);
        setSelectedFile?.(updatedFiles);
        setFiles(updatedFiles);
        onChange?.(updatedFiles);
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleDownload = () => {
        if (!files) return;
        const a = document.createElement('a');
        a.href = URL.createObjectURL(files[0]);
        a.download = files[0].name || 'downloaded-file';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    useEffect(() => {
        if (selectedFile) {
            setFiles(selectedFile);
        }
    }, [selectedFile]);

    if (isPreview) {
        return files.length > 0 ? (
            files.map((file) => (
                <Button
                    key={file.name}
                    width="w-fit"
                    variant="fileDownloadBlue"
                    fontWeight="bold"
                    className="cursor-default px-4"
                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124]" />}
                >
                    <div className="flex items-center gap-2">
                        {file.name}
                        <Image src="/assets/newIcon/download.svg" alt="download icon" width={12} height={13.5} className="ml-5 flex-shrink-0 cursor-pointer" onClick={handleDownload} />
                    </div>
                </Button>
            ))
        ) : (
            <p className="place-content-center">선택된 파일 없음</p>
        );
    }

    return (
        <div className="flex flex-col gap-[10px]">
            <div className="flex w-full gap-3">
                <label>
                    <input ref={fileInputRef} type="file" name={name} accept={accept} multiple onChange={handleFileChange} className="hidden" disabled={isDisabled} />
                    <Button width="w-[139px]" variant="allBlue" fontWeight="bold" onClick={handleButtonClick} className={isDisabled ? 'cursor-default' : 'cursor-pointer'}>
                        파일 선택
                    </Button>
                </label>
                {files.length === 0 && <p className="place-content-center">선택된 파일 없음</p>}

                {files.length > 0 && (
                    <>
                        {files.map((file) =>
                            isDownload ? (
                                <Button
                                    key={file.name}
                                    width="w-fit"
                                    variant="fileDownloadBlue"
                                    fontWeight="bold"
                                    className="cursor-default px-4"
                                    onClose={() => handleRemoveFile(file.name)}
                                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124]" />}
                                >
                                    <div className="flex items-center gap-2">
                                        {file.name}
                                        <Image src="/assets/newIcon/download.svg" alt="download icon" width={12} height={13.5} className="ml-5 flex-shrink-0 cursor-pointer" onClick={handleDownload} />
                                    </div>
                                </Button>
                            ) : (
                                <Button
                                    key={file.name}
                                    width="w-fit"
                                    variant="bgGray"
                                    fontWeight="bold"
                                    className="cursor-default px-4"
                                    onClose={() => handleRemoveFile(file.name)}
                                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="close" width={20} height={20} />}
                                >
                                    {file.name}
                                </Button>
                            )
                        )}
                    </>
                )}
            </div>
            {hasDiscription && <li className="ml-4 text-[#58616A]">첨부파일은 gif, png, jpg, pdf 파일만 선택 가능합니다.</li>}
        </div>
    );
};

export default FormFile;