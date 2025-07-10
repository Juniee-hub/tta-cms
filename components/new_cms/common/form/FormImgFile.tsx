'use client';

import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    name: string;
    accept?: string;
    onChange?: (file?: File) => void;
    description?: string;
    hasDiscription?: boolean;
    isDisabled?: boolean;
    isDownload?: boolean;
    isPreview?: boolean;
    selectedFile?: File;
    onlyDownload?: boolean;
}

const FormImgFile = ({
    name,
    accept = 'image/*',
    onChange,
    description = '권장사이즈 최소 000x000 이상',
    hasDiscription = true,
    isDisabled = false,
    isDownload = false,
    isPreview = true,
    selectedFile,
    onlyDownload = false,
}: Props) => {
    const [imageFile, setImageFile] = useState<File | null>(selectedFile || null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (!selectedFile) return;

        setImageFile(selectedFile);
        setPreviewUrl(URL.createObjectURL(selectedFile));
        onChange?.(selectedFile);
    };

    const handleRemoveFile = () => {
        if (previewUrl) URL.revokeObjectURL(previewUrl);

        setImageFile(null);
        setPreviewUrl(null);
        onChange?.(undefined);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleDownload = () => {
        if (!previewUrl || !imageFile) return;
        const a = document.createElement('a');
        a.href = previewUrl;
        a.download = imageFile.name || 'downloaded-image';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    useEffect(() => {
        if (!selectedFile) return;
        const url = URL.createObjectURL(selectedFile);
        setPreviewUrl(url);

        return () => {
            URL.revokeObjectURL(url);
        };
    }, [selectedFile]);

    return (
        <div className="flex flex-col gap-[10px]">
            <div className="flex w-full flex-col gap-3">
                {isPreview && (
                    <div className="flex size-[200px] items-center justify-center overflow-hidden rounded-lg bg-[#F6F9FA]">
                        {previewUrl ? (
                            <Image src={previewUrl} alt="previewa" width={200} height={200} className="object-cover" />
                        ) : (
                            <Image src="/assets/newIcon/preview.svg" alt="file" width={50} height={50} />
                        )}
                    </div>
                )}

                <div className="flex gap-3">
                    <input ref={fileInputRef} type="file" name={name} accept={accept} onChange={handleFileChange} className="hidden" />
                    {!onlyDownload && (
                        <Button width="w-[139px]" variant="allBlue" fontWeight="bold" onClick={handleButtonClick} disabled={isDisabled}>
                            파일 선택
                        </Button>
                    )}

                    {imageFile ? (
                        isDownload ? (
                            <Button
                                width="w-fit"
                                variant="fileDownloadBlue"
                                fontWeight="bold"
                                className="cursor-default px-4"
                                onClose={onlyDownload ? undefined : handleRemoveFile}
                                leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124]" />}
                            >
                                <div className="flex items-center gap-2">
                                    {imageFile.name}
                                    <Image src="/assets/newIcon/download.svg" alt="download icon" width={12} height={13.5} className="ml-5 flex-shrink-0 cursor-pointer" onClick={handleDownload} />
                                </div>
                            </Button>
                        ) : (
                            <Button
                                width="w-fit"
                                variant="bgGray"
                                fontWeight="bold"
                                className="cursor-default px-4"
                                onClose={handleRemoveFile}
                                leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} />}
                            >
                                {imageFile.name}
                            </Button>
                        )
                    ) : (
                        <p className="place-content-center">선택된 파일 없음</p>
                    )}
                </div>
            </div>

            {hasDiscription && <li className="ml-4 text-[#58616A]">{description}</li>}
        </div>
    );
};

export default FormImgFile;
