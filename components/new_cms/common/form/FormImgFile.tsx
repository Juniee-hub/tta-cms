'use client';

import Image from 'next/image';
import React, { useRef, useState } from 'react';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    name: string;
    accept?: string;
    onChange?: (file?: File) => void;
}

const FormImgFile = ({ name, accept = 'image/*', onChange }: Props) => {
    const [imageFile, setImageFile] = useState<File | null>(null);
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

    return (
        <div className="flex flex-col gap-[10px]">
            <div className="flex w-full flex-col gap-3">
                <div className="flex size-[200px] items-center justify-center overflow-hidden rounded-lg bg-[#F6F9FA]">
                    {previewUrl ? (
                        <Image src={previewUrl} alt="previewa" width={200} height={200} className="object-cover" />
                    ) : (
                        <Image src="/assets/newIcon/preview.svg" alt="file" width={50} height={50} />
                    )}
                </div>

                <input ref={fileInputRef} type="file" name={name} accept={accept} onChange={handleFileChange} className="hidden" />
                <Button width="w-[139px]" variant="allBlue" fontWeight="bold" onClick={handleButtonClick}>
                    파일 선택
                </Button>

                {imageFile && (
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
                )}
            </div>

            <li className="ml-4 text-[#58616A]">권장사이즈 최소 000x000 이상</li>
        </div>
    );
};

export default FormImgFile;
