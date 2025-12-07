'use client';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import React, { useCallback, useEffect, useMemo, useRef, useState, forwardRef, InputHTMLAttributes, SetStateAction } from 'react';

type FileRejectionType = {
    file: File;
    errors: string[];
};

export type DragFileInputType = {
    accept?: string | string[];

    multiple?: boolean;

    maxSize?: number;

    disabled?: boolean;

    onFiles?: (files: File[]) => void;

    onReject?: (rejections: FileRejectionType[]) => void;

    inputProps?: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'accept' | 'multiple' | 'onChange' | 'disabled'>;

    clickOpens?: boolean;

    innerClassName?: string;

    setIsModalOpen?: React.Dispatch<SetStateAction<boolean>>;

    borderColor?: string;
};

function normalizeAccept(accept?: string | string[]) {
    if (!accept) return undefined;
    return Array.isArray(accept) ? accept.join(',') : accept;
}

function matchAccept(file: File, accept?: string) {
    if (!accept) return true;
    const tokens = accept
        .split(',')
        .map((t) => t.trim().toLowerCase())
        .filter(Boolean);
    const mime = file.type.toLowerCase();
    const name = file.name.toLowerCase();

    return tokens.some((t) => {
        if (t.endsWith('/*')) {
            const prefix = t.replace('/*', '');
            return mime.startsWith(prefix);
        }
        if (t.startsWith('.')) {
            return name.endsWith(t);
        }

        return mime === t;
    });
}

export const DragFileInput = forwardRef<HTMLInputElement, DragFileInputType>(
    ({ accept, multiple = true, maxSize = 10 * 1024 * 1024, disabled, onFiles, setIsModalOpen, onReject, inputProps, clickOpens = true, innerClassName, borderColor }, ref) => {
        const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

        const [isDragging, setIsDragging] = useState(false);
        const [errors, setErrors] = useState<string[]>([]);
        const inputRef = useRef<HTMLInputElement | null>(null);

        const mergedRef = useCallback(
            (node: HTMLInputElement) => {
                inputRef.current = node;
                if (typeof ref === 'function') ref(node);
                else if (ref) (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
            },
            [ref]
        );

        const onRemoveFile = () => {
            setSelectedFiles([]);
        };

        const acceptAttr = useMemo(() => normalizeAccept(accept), [accept]);

        const processFiles = useCallback(
            (list: FileList | null) => {
                if (!list || disabled) return;
                const valid: File[] = [];
                const rejects: FileRejectionType[] = [];

                Array.from(list).forEach((file) => {
                    const reasons: string[] = [];
                    if (!matchAccept(file, acceptAttr)) reasons.push('허용되지 않는 파일 형식입니다.');
                    if (file.size > maxSize) reasons.push(`파일 크기 초과: 최대 ${(maxSize / (1024 * 1024)).toFixed(1)}MB`);

                    if (reasons.length) rejects.push({ file, errors: reasons });
                    else valid.push(file);
                });

                if (rejects.length) onReject?.(rejects);
                if (valid.length) onFiles?.(valid);

                setErrors(rejects.flatMap((r) => r.errors));
                setSelectedFiles(valid);

                if (inputRef.current) inputRef.current.value = '';
            },
            [acceptAttr, disabled, maxSize, onFiles, onReject]
        );

        useEffect(() => {
            if (errors.length > 0 && setIsModalOpen) {
                setIsModalOpen(true);
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [errors]);

        const open = useCallback(() => {
            if (!disabled) inputRef.current?.click();
        }, [disabled]);

        const onInputChange = useCallback<React.ChangeEventHandler<HTMLInputElement>>(
            (e) => {
                processFiles(e.currentTarget.files);
            },
            [processFiles]
        );

        const prevent = (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
        };

        const onDragEnter = (e: React.DragEvent) => {
            prevent(e);
            if (!disabled) setIsDragging(true);
        };
        const onDragOver = (e: React.DragEvent) => {
            prevent(e);
            if (!disabled) setIsDragging(true);
        };
        const onDragLeave = (e: React.DragEvent) => {
            prevent(e);
            setIsDragging(false);
        };
        const onDrop = (e: React.DragEvent) => {
            prevent(e);
            setIsDragging(false);
            if (disabled) return;
            processFiles(e.dataTransfer.files);
        };

        const handleKeyDown = (e: React.KeyboardEvent) => {
            if (disabled) return;
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (clickOpens) open();
            }
        };

        const styles = {
            ctn: `w-full flex flex-col gap-[12px]`,
            area: `flex w-full items-center justify-center rounded-2xl border-[1px] border-dashed h-[120px] border-[#86AFF9] px-[24px] py-[32px] transition`,
            areaCtn: `flex items-center gap-[24px] text-center`,
            text: `font-semibold text-[17px] text-center`,
            inputCtn: `flex gap-[12px] items-center`,
            button: `w-[120px] h-[44px] flex justify-center items-center bg-[#ecf2fe] p-3.5 rounded-[5px] border border-solid border-[#a4c3fa] font-bold text-[15px]  text-center text-[#0b50d0]`,
            errorCtn: `mt-3 list-disc space-y-1 pl-5 text-sm text-red-600`,
        };

        return (
            <div className={styles.ctn}>
                <div
                    role={clickOpens ? 'button' : 'region'}
                    tabIndex={disabled ? -1 : 0}
                    aria-disabled={disabled}
                    onKeyDown={handleKeyDown}
                    onClick={() => clickOpens && open()}
                    onDragEnter={onDragEnter}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                    className={cn(
                        [styles.area, disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer', isDragging ? 'border-[#86AFF9]' : 'border-gray-300 hover:border-gray-400'].join(' '),
                        borderColor
                    )}
                >
                    <div className={[styles.areaCtn, innerClassName ?? ''].join(' ')}>
                        {selectedFiles.length === 0 ? (
                            <>
                                <Image src="/cms/assets/icon/stc/UPLOADDRAG.svg" alt="UPLOADDRAG" width={63} height={54} unoptimized />
                                <p className={cn(styles.text)}>
                                    첨부할 파일을 이곳에 <span className="text-[#0B50D0]">드래그</span>하여 추가할 수 있습니다.
                                </p>
                            </>
                        ) : selectedFiles.length === 1 ? (
                            selectedFiles[0].name
                        ) : (
                            `${selectedFiles[0].name} 외 ${selectedFiles.length - 1}개`
                        )}
                    </div>
                </div>

                <div className={cn(styles.inputCtn)}>
                    <button type="button" onClick={open} disabled={disabled} className={cn(styles.button)}>
                        찾아보기
                    </button>
                    <span className="text-sm text-gray-600" aria-live="polite" title={selectedFiles.length ? selectedFiles.map((f) => f.name).join(', ') : undefined}>
                        {selectedFiles.length === 0 ? (
                            '선택된 파일 없음'
                        ) : selectedFiles.length === 1 ? (
                            <div className="flex h-[40px] items-center gap-5 self-stretch rounded-[5px] bg-[#f4f5f6] p-3.5">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 20 21" fill="none">
                                    <path
                                        fillRule="evenodd"
                                        clipRule="evenodd"
                                        d="M9.87571 4.60326C11.6801 2.79891 14.6055 2.79891 16.4099 4.60327C18.2142 6.40763 18.2142 9.33307 16.4099 11.1374L9.99251 17.5547C9.73216 17.8151 9.31005 17.8151 9.0497 17.5547C8.78935 17.2944 8.78935 16.8723 9.0497 16.6119L15.4671 10.1946C16.7507 8.91096 16.7507 6.82974 15.4671 5.54607C14.1834 4.26243 12.1022 4.26241 10.8185 5.54608L4.10086 12.2637C3.29788 13.0667 3.29787 14.3686 4.10086 15.1716C4.90384 15.9746 6.20573 15.9746 7.00872 15.1716L13.0358 9.14456C13.3248 8.85557 13.3248 8.387 13.0358 8.09801C12.7468 7.80904 12.2782 7.80904 11.9893 8.09801L6.26251 13.8248C6.00216 14.0851 5.58005 14.0851 5.3197 13.8248C5.05935 13.5644 5.05935 13.1423 5.3197 12.882L11.0464 7.15522C11.8561 6.34553 13.169 6.34552 13.9786 7.15522C14.7883 7.96491 14.7883 9.27766 13.9786 10.0873L7.95153 16.1144C6.62785 17.4381 4.48172 17.4381 3.15804 16.1144C1.83437 14.7907 1.83436 12.6446 3.15803 11.3209L9.87571 4.60326Z"
                                        fill="#256EF4"
                                    />
                                </svg>
                                <p className="text-[14px] text-[#1e2124]">{selectedFiles[0].name}</p>
                                <button onClick={onRemoveFile}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 24 25" fill="none">
                                        <path d="M16 8.5L8 16.5M16 16.5L8 8.5" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                </button>
                            </div>
                        ) : (
                            `${selectedFiles[0].name} 외 ${selectedFiles.length - 1}개`
                        )}
                    </span>
                </div>

                <input ref={mergedRef} type="file" accept={acceptAttr} multiple={multiple} disabled={disabled} onChange={onInputChange} className="sr-only" {...inputProps} />
            </div>
        );
    }
);

DragFileInput.displayName = 'DragFileInput';
