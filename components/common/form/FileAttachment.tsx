import { useRef } from 'react';
import IconX from '@/components/icon/icon-x';
import IconPdf from '@/components/icon/icon-pdf';
import { FileType } from '@/types/bulletin-board/schema';


interface FileAttachmentProps {
    files: FileType[];
    newFiles: File[];
    deleteFileIds: string;
    onFileAdd: (files: File[]) => void;
    onFileRemove: (file: FileType | File) => void;
    onDeleteIdChange: (deleteFileIds: string) => void;
    accept?: string;
    selectedFilesCount: number;
    className?: string;
    minWidth?: string;
}

const FileAttachment = ({
    files,
    newFiles,
    deleteFileIds,
    onFileAdd,
    onFileRemove,
    onDeleteIdChange,
    accept = '.pdf, .docx',
    selectedFilesCount = 0,
    className = '',
    minWidth = 'min-w-[6.25rem]'
}: FileAttachmentProps) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = e.target.files;
        if (selectedFiles && selectedFiles.length > 0) {
            const filesArray = Array.from(selectedFiles);
            onFileAdd(filesArray);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const handleRemoveFile = (file: FileType | File) => {
        if ('fileId' in file && file.fileId) {
            const newDeleteFileIds = deleteFileIds 
                ? deleteFileIds.split(',').concat(file.fileId.toString()).join(',')
                : file.fileId.toString();
            onDeleteIdChange(newDeleteFileIds);
        }
        onFileRemove(file);
    };

    const getDisplayName = (file: FileType | File) => {
        if (file instanceof File) {
            return file.name;
        }
        return file.fileName;
    };

    const allFiles = [...files, ...newFiles];
    const displayValue = allFiles.map(getDisplayName).join(', ');

    return (
        <>
            <div className={`mb-4 items-start justify-between gap-4 sm:flex ${className}`}>
                <label htmlFor="attachment" className={`${minWidth} shrink-0 md:pt-2`}>
                    첨부파일
                </label>
                <div className="flex grow gap-2">
                    <button 
                        type="button" 
                        className="btn btn-info shrink-0 rounded-md" 
                        onClick={handleUploadClick}
                    >
                        파일선택
                    </button>
                    <input 
                        ref={fileInputRef} 
                        type="file" 
                        multiple
                        accept={accept} 
                        onChange={handleFileChange} 
                        className="hidden" 
                    />
                    <input
                        type="text"
                        id="attachment"
                        placeholder="현재 등록된 파일이 없습니다."
                        value={`${selectedFilesCount}개의 파일이 등록되었습니다.`}
                        readOnly
                        className="form-input rounded-md"
                    />
                </div>
            </div>

            {allFiles.length > 0 && (
                <div className={`mb-4 items-start gap-4 text-sm sm:flex ${className}`}>
                    <div className={`${minWidth} shrink-0 md:pt-2`}></div>
                    <div className="flex flex-wrap items-center gap-2">
                        {files.map((file, index) => (
                            <div key={index} className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-2 py-1">
                                <IconPdf className="!h-5 !w-5" />
                                <span>{getDisplayName(file)}</span>
                                <button type="button" onClick={() => handleRemoveFile(file)}>
                                    <IconX />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
};

export default FileAttachment; 