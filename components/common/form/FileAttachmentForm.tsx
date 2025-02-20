import React, { useRef } from 'react';
import { IconPdf, IconX, IconFile, IconFileSpreadsheet, IconPhoto } from '@tabler/icons-react';

interface FileAttachmentFormProps {
    files: any[];
    setFiles: (files: any[]) => void;
    setActiveDeleteFile: (active: boolean) => void;
    activeDeleteFile: boolean;
    handleSetFileDeleteIds?: (fileId: number) => void;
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

const FileAttachmentForm = ({ files, setFiles, setActiveDeleteFile, activeDeleteFile, handleSetFileDeleteIds }: FileAttachmentFormProps) => {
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
            setActiveDeleteFile(true);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemoveFile = (indexToRemove: number) => {
        setFiles((prevFiles) => {
            const updatedFiles = prevFiles.filter((_, index) => index !== indexToRemove);
            if (updatedFiles.length === 0) {
                setActiveDeleteFile(false);
            }
            return updatedFiles;
        });
    };

    return (
        <>
            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                <label htmlFor="attachment" className="w-24 shrink-0">
                    첨부파일
                </label>
                <div className="flex grow">
                    <button type="button" className="btn btn-info shrink-0 rounded-md" onClick={handleUploadClick}>
                        파일선택
                    </button>
                    <input 
                        ref={fileInputRef} 
                        id="fileInput" 
                        type="file" 
                        accept=".pdf, .docx" 
                        onChange={handleFileChange} 
                        className="hidden" 
                        multiple
                    />
                    <input
                        type="text"
                        id="attachment"
                        placeholder="선택된 파일이 없습니다."
                        value={files.length > 0 ? files.map((file: any) => file.fileName || file.name).join(', ') : ''}
                        readOnly
                        className="form-input rounded-md"
                    />
                </div>
            </div>
            <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                <div className="w-24 shrink-0"></div>
                <div className="flex flex-wrap items-center gap-2">
                    {files.length > 0 &&
                        files.map((file: any, index: number) => (
                            <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                {getFileIcon(file.fileName || file.name)}
                                <span>{file.fileName || file.name}</span>
                                {file.fileId && handleSetFileDeleteIds ? (
                                    <button 
                                        type="button" 
                                        onClick={() => handleSetFileDeleteIds(file.fileId)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <IconX className="!h-4 !w-4" />
                                    </button>
                                ) : (
                                    <button 
                                        type="button" 
                                        onClick={() => handleRemoveFile(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <IconX className="!h-4 !w-4" />
                                    </button>
                                )}
                            </div>
                        ))}
                </div>
            </div>
        </>
    );
};

export default FileAttachmentForm;
