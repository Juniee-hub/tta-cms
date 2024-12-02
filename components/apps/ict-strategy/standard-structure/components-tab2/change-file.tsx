import React, { useRef, useState } from 'react';

type ChangeFileProp = {
    onBack: () => void;
};

const ChangeFile = ({ onBack }: ChangeFileProp) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="pt-5">
            <h2 className="mb-4 text-lg font-semibold">데이터 파일 변경</h2>
            <form className="flex items-center gap-4">
                <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                    첨부파일
                </label>
                <div className="flex grow items-center">
                    <input
                        type="text"
                        id="attachment"
                        placeholder="파일명을 입력해주세요"
                        value={file ? file.name : ''}
                        readOnly
                        className="form-input grow px-4 py-2 text-sm border rounded"
                    />
                </div>
                <input
                    ref={fileInputRef}
                    id="fileInput"
                    type="file"
                    accept=".pdf, .docx"
                    onChange={handleFileChange}
                    className="hidden"
                />
                <button
                    type="button"
                    className="btn btn-primary px-6 py-2 text-sm font-semibold"
                    onClick={handleUploadClick}
                >
                    파일첨부
                </button>
            </form>
            <div className="mt-5 flex justify-center">
                <button className="btn btn-primary px-6 py-2 text-sm font-semibold" onClick={onBack}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default ChangeFile;
