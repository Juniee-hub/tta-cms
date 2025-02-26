import React, { useRef } from 'react';
import { IconPdf, IconX, IconFile, IconFileSpreadsheet, IconPhoto } from '@tabler/icons-react';
import ErrorMessage from './ErrorMessage';

interface FileAttachmentFormProps {
    files: any[];
    setFiles: (files: any[]) => void;
    setActiveDeleteFile?: (active: boolean) => void;
    activeDeleteFile?: boolean;
    handleSetFileDeleteIds?: (fileId: number) => void;
    error?: string;
    required?: boolean;
    readOnly?: boolean;
    isView?: boolean;
    downloadHandler?: (any) => void;
}

const getFileIcon = (fileName: string) => {
    const extension = fileName.split('.').pop()?.toLowerCase();

    switch (extension) {
        case 'pdf':
            return <IconPdf className="!h-5 !w-5" />;
        case 'jpg':
        case 'jpeg':
        case 'png':
        case 'gif':
        case 'bmp':
        case 'webp':
            return <IconPhoto className="!h-5 !w-5" />;
        case 'xls':
        case 'xlsx':
        case 'csv':
            return <IconFileSpreadsheet className="!h-5 !w-5" />;
        case 'doc':
        case 'docx':
        case 'hwp':
            return <IconFile className="!h-5 !w-5" />;
        default:
            return <IconFile className="!h-5 !w-5" />;
    }
};

const FileAttachmentForm = ({ files, setFiles, setActiveDeleteFile, handleSetFileDeleteIds, error, required, readOnly, isView, downloadHandler }: FileAttachmentFormProps) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files;

        if (selectedFiles && selectedFiles.length > 0) {
            // Convert FileList to Array and add all selected files
            const newFiles = Array.from(selectedFiles);
            setFiles([...files, ...newFiles]);
            if (setActiveDeleteFile) {
                setActiveDeleteFile(true);
            }
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemoveFile = (indexToRemove: number) => {
        setFiles([...files.filter((_, index) => index !== indexToRemove)]);
        if (files.length - 1 === 0) {
            if (setActiveDeleteFile) {
                setActiveDeleteFile(false);
            }
        }
    };

    return (
        <>
            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                <label htmlFor="attachment" className="w-24 shrink-0 md:mb-0">
                    첨부파일
                    {required && <span className="ml-1 text-red-500">*</span>}
                </label>
                <div className="flex-1">
                    <div className="flex grow">
                        {!readOnly && (
                            <button type="button" className="btn btn-info shrink-0 rounded-md rounded-r-none" onClick={handleUploadClick}>
                                파일선택
                            </button>
                        )}
                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" multiple />
                        <input
                            type="text"
                            id="attachment"
                            placeholder="선택된 파일이 없습니다."
                            value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                            readOnly
                            className={`form-input rounded-md ${!readOnly ? 'rounded-l-none' : ''}`}
                        />
                    </div>
                    {files.length === 0 && <ErrorMessage message={error} />}
                </div>
            </div>
            <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                <div className="w-24 shrink-0"></div>
                <div className="flex flex-wrap items-center gap-2">
                    {files.length > 0 &&
                        files.map((file: any, index: number) => (
                            <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                {getFileIcon(file.fileName || file.name)}
                                <span 
                                    className={isView ? "cursor-pointer text-blue-600 hover:text-blue-800" : ""}
                                    onClick={() => isView && downloadHandler && downloadHandler(file)}
                                >
                                    {file.fileName || file.name}
                                </span>
                                {!readOnly && (
                                    file.fileId && handleSetFileDeleteIds ? (
                                        <button type="button" onClick={() => handleSetFileDeleteIds(file.fileId)} className="text-red-500 hover:text-red-700">
                                            <IconX className="!h-4 !w-4" />
                                        </button>
                                    ) : (
                                        <button type="button" onClick={() => handleRemoveFile(index)} className="text-red-500 hover:text-red-700">
                                            <IconX className="!h-4 !w-4" />
                                        </button>
                                    )
                                )}
                            </div>
                        ))}
                </div>
            </div>
        </>
    );
};

export default FileAttachmentForm;
