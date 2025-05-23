'use client';

import React, { useRef, useState } from 'react';

const MultiFileInput = () => {
    const [files, setFiles] = useState<File[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        const newFiles = [...files, ...selectedFiles];
        setFiles(newFiles);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    const handleRemoveFile = (index: number) => {
        const newFiles = files.filter((_, i) => i !== index);
        setFiles(newFiles);
    };

    return (
        <div className="flex gap-3">
            {/* 파일 선택 버튼 */}
            <div className="flex items-center gap-3">
                <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#256ef4] bg-[#ecf2fe] px-10" onClick={() => inputRef.current?.click()}>
                    <p className="text-center text-[15px] font-bold leading-[10%] text-[#0b50d0]">파일선택</p>
                </button>
                <input ref={inputRef} type="file" className="hidden" multiple onChange={handleFileChange} />
            </div>

            {/* 파일 목록 뱃지 */}
            <div className="flex flex-wrap items-center gap-2">
                {files.length === 0 && <p className="text-[15px] font-normal text-[#1e2124]">선택된 파일 없음</p>}
                {files.map((file, index) => (
                    <div key={index} className="flex h-[44px] w-[184px] items-center justify-between rounded-[5px] bg-[#f4f5f6] p-3.5">
                        {/* 파일 아이콘 */}
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 20 21" fill="none" className="mr-1 shrink-0">
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9.87571 4.60326C11.6801 2.79891 14.6055 2.79891 16.4099 4.60327C18.2142 6.40763 18.2142 9.33307 16.4099 11.1374L9.99251 17.5547C9.73216 17.8151 9.31005 17.8151 9.0497 17.5547C8.78935 17.2944 8.78935 16.8723 9.0497 16.6119L15.4671 10.1946C16.7507 8.91096 16.7507 6.82974 15.4671 5.54607C14.1834 4.26243 12.1022 4.26241 10.8185 5.54608L4.10086 12.2637C3.29788 13.0667 3.29787 14.3686 4.10086 15.1716C4.90384 15.9746 6.20573 15.9746 7.00872 15.1716L13.0358 9.14456C13.3248 8.85557 13.3248 8.387 13.0358 8.09801C12.7468 7.80904 12.2782 7.80904 11.9893 8.09801L6.26251 13.8248C6.00216 14.0851 5.58005 14.0851 5.3197 13.8248C5.05935 13.5644 5.05935 13.1423 5.3197 12.882L11.0464 7.15522C11.8561 6.34553 13.169 6.34552 13.9786 7.15522C14.7883 7.96491 14.7883 9.27766 13.9786 10.0873L7.95153 16.1144C6.62785 17.4381 4.48172 17.4381 3.15804 16.1144C1.83437 14.7907 1.83436 12.6446 3.15803 11.3209L9.87571 4.60326Z"
                                fill="#256EF4"
                            />
                        </svg>

                        {/* 파일명 (말줄임 처리) */}
                        <p className="max-w-[120px] truncate text-[15px] font-semibold text-[#1e2124] ">{file.name}</p>

                        {/* 삭제 버튼 */}
                        <button onClick={() => handleRemoveFile(index)} className="ml-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M16 8L8 16M16 16L8 8" stroke="#222222" stroke-width="1.5" stroke-linecap="round" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MultiFileInput;
