'use client';

import React, { useRef, useState } from 'react';

const VideoFileInput = () => {
    const [file, setFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];

        if (selectedFile && selectedFile.type.startsWith('video/')) {
            setFile(selectedFile);
            const url = URL.createObjectURL(selectedFile);
            setPreviewUrl(url);
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
        setPreviewUrl(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    return (
        <div className="mt-[10px] flex flex-col">
            {/* 상단 파일 선택 영역 */}
            <div className="flex justify-start gap-3 self-stretch border-t border-solid border-[#1e2124] bg-white p-2.5">
                <div className="relative">
                    <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#256ef4] bg-[#ecf2fe] px-10" onClick={() => inputRef.current?.click()}>
                        <p className="text-center text-[15px] font-bold leading-[10%] text-[#0b50d0]">파일선택</p>
                    </button>
                    <input ref={inputRef} type="file" accept="video/*" className="hidden" onChange={handleFileChange} />
                </div>

                {file && (
                    <div className="flex h-[44px] items-center gap-5 rounded-[5px] bg-[#f4f5f6] p-3.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 20 21" fill="none">
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9.87571 4.60326C11.6801 2.79891 14.6055 2.79891 16.4099 4.60327C18.2142 6.40763 18.2142 9.33307 16.4099 11.1374L9.99251 17.5547C9.73216 17.8151 9.31005 17.8151 9.0497 17.5547C8.78935 17.2944 8.78935 16.8723 9.0497 16.6119L15.4671 10.1946C16.7507 8.91096 16.7507 6.82974 15.4671 5.54607C14.1834 4.26243 12.1022 4.26241 10.8185 5.54608L4.10086 12.2637C3.29788 13.0667 3.29787 14.3686 4.10086 15.1716C4.90384 15.9746 6.20573 15.9746 7.00872 15.1716L13.0358 9.14456C13.3248 8.85557 13.3248 8.387 13.0358 8.09801C12.7468 7.80904 12.2782 7.80904 11.9893 8.09801L6.26251 13.8248C6.00216 14.0851 5.58005 14.0851 5.3197 13.8248C5.05935 13.5644 5.05935 13.1423 5.3197 12.882L11.0464 7.15522C11.8561 6.34553 13.169 6.34552 13.9786 7.15522C14.7883 7.96491 14.7883 9.27766 13.9786 10.0873L7.95153 16.1144C6.62785 17.4381 4.48172 17.4381 3.15804 16.1144C1.83437 14.7907 1.83436 12.6446 3.15803 11.3209L9.87571 4.60326Z"
                                fill="#256EF4"
                            />
                        </svg>
                        <p className="text-[14px] text-[#1e2124]">{file.name}</p>
                        <button onClick={handleRemoveFile}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 24 25" fill="none">
                                <path d="M16 8.5L8 16.5M16 16.5L8 8.5" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {/* 미리보기 영역 */}
            <div className="flex flex-col justify-center self-stretch border-b border-t border-solid border-[#cdd1d0] bg-white p-2.5">
                <div className="flex h-[400px] w-[full] items-center justify-center gap-5 self-stretch rounded-[5px] border border-solid border-[#256ef4] bg-[#f4f5f6] p-[20px] px-6">
                    {previewUrl ? <video src={previewUrl} controls className="h-full w-full rounded object-contain" /> : <span className="text-sm text-gray-500">Preview</span>}
                </div>
            </div>
        </div>
    );
};

export default VideoFileInput;
