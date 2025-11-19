'use client';
import { useEffect, useRef, useState } from 'react';

interface ButtonType {
    text: string;
    color: string;
    bg: string;
    width: string;
    height: string;
    border?: string;
    onClick?: () => void;
}
const Button = ({ text, color, bg, width, height, border, onClick }: ButtonType) => {
    return (
        <button className={`${width} ${height} ${bg} ${border} flex h-10 items-center justify-center gap-3 whitespace-nowrap rounded-[5px] px-5`} onClick={onClick}>
            <p className={`${color} text-center text-[15px] font-bold leading-[10%]`}> {text}</p>
        </button>
    );
};

interface FileItemType {
    id: number;
    file: File | null;
}

const FileUploadRow = ({
    file,
    onFileChange,
    onFileRemove,
    onRemoveRow,
    showAdd,
    onAddRow,
    showBottomBorder,
}: {
    file: File | null;
    onFileChange: (file: File | null) => void;
    onFileRemove: () => void;
    onRemoveRow: () => void;
    showAdd: boolean;
    onAddRow: () => void;
    showBottomBorder: boolean;
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <div className={`flex max-w-[1094px] items-center justify-between ${showBottomBorder ? 'mb-2.5 border-b border-[#cdd1d0] pb-2.5' : ''}`}>
            <div className="flex max-w-[calc(100%-74px-30px)] items-center justify-start gap-[14px]">
                {/* 파일 선택 */}
                <div className="relative">
                    <button type="button" className="flex h-[44px] items-center gap-5 rounded-[5px] border border-solid border-[#C4D8FC] bg-[#ecf2fe] px-6" onClick={() => inputRef.current?.click()}>
                        파일선택
                    </button>
                    <input
                        ref={inputRef}
                        type="file"
                        className="hidden"
                        onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) onFileChange(file);
                        }}
                    />
                </div>

                {file && (
                    <div className="flex h-[40px] min-w-[184px] items-center gap-[30px] rounded-[5px] bg-[#f4f5f6] p-3.5">
                        <div className="flex min-w-0 grow items-center gap-[4px]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none" className="h-[20px] w-[20px]">
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M9.87571 4.60326C11.6801 2.79891 14.6055 2.79891 16.4099 4.60327C18.2142 6.40763 18.2142 9.33307 16.4099 11.1374L9.99251 17.5547C9.73216 17.8151 9.31005 17.8151 9.0497 17.5547C8.78935 17.2944 8.78935 16.8723 9.0497 16.6119L15.4671 10.1946C16.7507 8.91096 16.7507 6.82974 15.4671 5.54607C14.1834 4.26243 12.1022 4.26241 10.8185 5.54608L4.10086 12.2637C3.29788 13.0667 3.29787 14.3686 4.10086 15.1716C4.90384 15.9746 6.20573 15.9746 7.00872 15.1716L13.0358 9.14456C13.3248 8.85557 13.3248 8.387 13.0358 8.09801C12.7468 7.80904 12.2782 7.80904 11.9893 8.09801L6.26251 13.8248C6.00216 14.0851 5.58005 14.0851 5.3197 13.8248C5.05935 13.5644 5.05935 13.1423 5.3197 12.882L11.0464 7.15522C11.8561 6.34553 13.169 6.34552 13.9786 7.15522C14.7883 7.96491 14.7883 9.27766 13.9786 10.0873L7.95153 16.1144C6.62785 17.4381 4.48172 17.4381 3.15804 16.1144C1.83437 14.7907 1.83436 12.6446 3.15803 11.3209L9.87571 4.60326Z"
                                    fill="#256EF4"
                                />
                            </svg>
                            <p className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-[15px] font-semibold text-[#1e2124]" title={file.name}>
                                {file.name}
                            </p>
                        </div>
                        <button className="w-[24px] items-center justify-center" onClick={onFileRemove}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25" fill="none">
                                <path d="M16 8.5L8 16.5M16 16.5L8 8.5" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>

            {showAdd ? (
                <Button text="추가" color="text-[#fff]" bg="bg-[#052561]" width="w-[74px]" height="h-[40px]" onClick={onAddRow} />
            ) : (
                <Button text="제거" color="text-[#1e2124]" bg="bg-[#fff]" width="w-[70px]" height="h-[40px]" border="border border-solid border-[#cdd1d0]" onClick={onRemoveRow} />
            )}
        </div>
    );
};

const FileInput = () => {
    const [rows, setRows] = useState<FileItemType[]>([{ id: 1, file: null }]);

    const handleFileChange = (index: number, file: File | null) => {
        const newRows = [...rows];
        newRows[index].file = file;
        setRows(newRows);
    };

    const handleFileRemove = (index: number) => {
        handleFileChange(index, null);
    };

    const addRow = () => {
        setRows([...rows, { id: Date.now(), file: null }]);
    };

    const removeRow = (index: number) => {
        setRows(rows.filter((_, i) => i !== index));
    };

    return (
        <div className="w-full">
            {rows.map((row, index) => (
                <FileUploadRow
                    key={row.id}
                    file={row.file}
                    onFileChange={(file) => handleFileChange(index, file)}
                    onFileRemove={() => handleFileRemove(index)}
                    onRemoveRow={() => removeRow(index)}
                    showAdd={index === rows.length - 1}
                    onAddRow={addRow}
                    showBottomBorder={rows.length > 1 && index !== rows.length - 1}
                />
            ))}
        </div>
    );
};



interface Props {
    file?: File | null
    onFileChange?: (file: File) => void
    height: string;
}

export const SingleFileInput = ({ file: propFile, height, onFileChange }: Props) => {
    const [file, setFile] = useState<File | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            if (onFileChange) {
                onFileChange(selectedFile)
            }
        }
    };

    const onRemoveFile = () => {
        setFile(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    useEffect(() => {
        if (propFile) {
            setFile(propFile);
        }

    }, [propFile])

    return (
        <div className={`${height} flex items-center gap-2 `}>
            {/* 파일 선택 버튼 */}
            <div className="relative">
                <button
                    type="button"
                    className={`${height} flex h-[44px] items-center gap-5 whitespace-nowrap rounded-[5px] border border-solid border-[#C4D8FC] bg-[#ecf2fe] px-6 text-center text-[15px]  font-bold text-[#0b50d0]`}
                    onClick={() => inputRef.current?.click()}
                >
                    파일선택
                </button>
                <input ref={inputRef} type="file" className="hidden" onChange={handleFileChange} />
            </div>

            {/* 선택된 파일 표시 + 제거 */}
            {file ? (
                <div className="flex h-[100%]  items-center gap-2 rounded bg-[#f4f5f6] px-2 py-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 20 21" fill="none" className="flex-shrink-0">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M9.87571 4.60326C11.6801 2.79891 14.6055 2.79891 16.4099 4.60327C18.2142 6.40763 18.2142 9.33307 16.4099 11.1374L9.99251 17.5547C9.73216 17.8151 9.31005 17.8151 9.0497 17.5547C8.78935 17.2944 8.78935 16.8723 9.0497 16.6119L15.4671 10.1946C16.7507 8.91096 16.7507 6.82974 15.4671 5.54607C14.1834 4.26243 12.1022 4.26241 10.8185 5.54608L4.10086 12.2637C3.29788 13.0667 3.29787 14.3686 4.10086 15.1716C4.90384 15.9746 6.20573 15.9746 7.00872 15.1716L13.0358 9.14456C13.3248 8.85557 13.3248 8.387 13.0358 8.09801C12.7468 7.80904 12.2782 7.80904 11.9893 8.09801L6.26251 13.8248C6.00216 14.0851 5.58005 14.0851 5.3197 13.8248C5.05935 13.5644 5.05935 13.1423 5.3197 12.882L11.0464 7.15522C11.8561 6.34553 13.169 6.34552 13.9786 7.15522C14.7883 7.96491 14.7883 9.27766 13.9786 10.0873L7.95153 16.1144C6.62785 17.4381 4.48172 17.4381 3.15804 16.1144C1.83437 14.7907 1.83436 12.6446 3.15803 11.3209L9.87571 4.60326Z"
                            fill="#256EF4"
                        />
                    </svg>
                    {/* <p className="max-w-[150px] overflow-hidden truncate whitespace-nowrap text-[14px]  text-[#1e2124]">{file.name}</p> */}
                    <p className="max-w-[150px] whitespace-pre-line break-all text-[14px] text-[#1e2124]">{file.name}</p>

                    <button onClick={onRemoveFile}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 24 25" fill="none" className="flex-shrink-0">
                            <path d="M16 8.5L8 16.5M16 16.5L8 8.5" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
            ) : (
                <p className="text-[15px] font-normal text-[#1e2124]">선택된 파일 없음</p>
            )}
        </div>
    );
};

export default FileInput;
