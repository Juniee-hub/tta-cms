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
}

const FileAttachment = ({
    files,
    newFiles,
    deleteFileIds,
    onFileAdd,
    onFileRemove,
    onDeleteIdChange,
    accept = '.pdf, .docx',
    selectedFilesCount = 0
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
            <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                <label htmlFor="attachment" className="w-24 shrink-0">
                    첨부파일
                </label>
                <div className="flex grow">
                    <button 
                        type="button" 
                        className="btn btn-info shrink-0 ltr:rounded-r-none rtl:rounded-none" 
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
                        className="form-input rounded-l-none"
                    />
                </div>
            </div>
            <div className="mb-4 items-center gap-5 text-sm sm:flex md:gap-10">
                <div className="w-24 shrink-0"></div>
                <div className="flex flex-wrap items-center gap-2">
                    {allFiles.map((file, index) => (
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
        </>
    );
};

export default FileAttachment; 