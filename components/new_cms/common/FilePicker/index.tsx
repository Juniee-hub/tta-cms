'use client';

import Image from 'next/image';
import React, { useRef, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    name: string;
    multiple?: boolean;
    accept?: string;
    selectedFiles?: File[];
    onChange?: (files: File[]) => void;
    hasPickerButton?: boolean;
    hasPreview?: boolean;
    isDisabled?: boolean;
    isDownload?: boolean;
    isDownloadOnly?: boolean;
    description?: string;
    className?: string;
}

const FilePicker = ({
    name,
    multiple = false,
    accept = '*',
    selectedFiles,
    onChange,
    hasPickerButton = true,
    hasPreview = false,
    isDisabled = false,
    isDownload = false,
    isDownloadOnly = false,
    description,
    className,
}: Props) => {
    const [files, setFiles] = useState<File[]>(selectedFiles || []);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = multiple ? e.target.files : e.target.files?.[0];
        if (!selectedFiles) return;

        if (multiple) {
            const fileArray = Array.from(selectedFiles as FileList);
            const newFiles = [...files, ...fileArray].filter((file, index, self) => index === self.findIndex((f) => f.name === file.name && f.size === file.size));
            setFiles(newFiles);
            onChange?.(newFiles);

            return;
        }

        setFiles([selectedFiles as File]);
        setPreviewUrl(URL.createObjectURL(selectedFiles as File));
        onChange?.(files);
    };

    const handleRemoveFile = (fileName: string) => {
        if (multiple) {
            const updatedFiles = files.filter((file) => file.name !== fileName);
            setFiles(updatedFiles);
            onChange?.(updatedFiles);

            return;
        }

        if (previewUrl) URL.revokeObjectURL(previewUrl);

        setFiles([]);
        setPreviewUrl(null);
        onChange?.([]);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };

    const handleDownload = (file: File) => {
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name || 'downloaded-file';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className={`${hasPreview ? 'my-[10px]' : ''} flex flex-col gap-[10px]`}>
            <div className="flex w-full flex-col gap-3">
                {hasPreview && (
                    <div className="flex size-[200px] items-center justify-center overflow-hidden rounded-lg bg-[#F6F9FA]">
                        {previewUrl ? (
                            <Image src={previewUrl} alt="previewa" width={200} height={200} className="object-cover" />
                        ) : (
                            <Image src="/assets/newIcon/preview.svg" alt="file" width={50} height={50} />
                        )}
                    </div>
                )}

                <div className="flex w-full flex-wrap gap-3">
                    <input ref={fileInputRef} type="file" name={name} accept={accept} onChange={handleFileChange} className="hidden" disabled={isDisabled} />
                    {hasPickerButton && (
                        <Button width="w-[139px]" variant="allBlue" fontWeight="bold" onClick={handleButtonClick} className={isDisabled ? 'cursor-default' : 'cursor-pointer'}>
                            파일 선택
                        </Button>
                    )}

                    {files.length > 0 ? (
                        files.map((file, index) => (
                            <React.Fragment key={`${file.name}-${index}`}>
                                {isDownload ? (
                                    <Button
                                        width="w-fit"
                                        variant="fileDownloadBlue"
                                        fontWeight="bold"
                                        className={`${className} cursor-default px-4 max-w-full`}
                                        onClose={isDownloadOnly ? undefined : () => handleRemoveFile(file.name)}
                                        leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
                                    >
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="truncate">{file.name}</span>
                                            <Image
                                                src="/assets/newIcon/download.svg"
                                                alt="download icon"
                                                width={12}
                                                height={13.5}
                                                className="ml-2 flex-shrink-0 cursor-pointer"
                                                onClick={() => handleDownload(file)}
                                            />
                                        </div>
                                    </Button>
                                ) : (
                                    <Button
                                        width="w-fit"
                                        variant="bgGray"
                                        fontWeight="bold"
                                        className="cursor-default px-4 max-w-full"
                                        onClose={() => handleRemoveFile(file.name)}
                                        leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="flex-shrink-0" />}
                                    >
                                        <span className="truncate">{file.name}</span>
                                    </Button>
                                )}
                            </React.Fragment>
                        ))
                    ) : (
                        <p className="place-content-center">선택된 파일 없음</p>
                    )}
                </div>
            </div>

            {description && <li className="ml-4 text-[#58616A]">{description}</li>}
        </div>
    );
};
export default FilePicker;
