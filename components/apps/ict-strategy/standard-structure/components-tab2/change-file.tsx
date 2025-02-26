import React, { useRef, useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { DataModelsResponse } from '@/types/icts/types';
import { ManageData } from '../makeDataTab2';
import { generateUUID } from '../components-tab2';
import LoadingDialog from '../../loadding';

type ChangeFileProp = {
    onBack: () => void;
    modelId: number | undefined;
    setData: React.Dispatch<React.SetStateAction<any[]>>;
}

const ChangeFile = ({ onBack, modelId, setData }: ChangeFileProp) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const { updateCSVFile, getModels } = useApiPortals();
    const [isLoading, setIsLoading] = useState(false);


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];
        
        if (uploadedFile) {
            setFile(uploadedFile);
        }
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleBackCurrent = async () => {
        if (file && modelId) {
            setIsLoading(true)
            const reqDTO = {
                modelId: modelId,
            };
            await updateCSVFile(file, reqDTO);
            const modelsResponse = (await getModels({upCodeId: 112})) as unknown as DataModelsResponse[];
            // 새로운 데이터로 포맷팅
            const formattedData: ManageData[] = modelsResponse
                .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                .map((item) => ({
                    modelId: item.modelId,
                    techDivId: item.techDivId,
                    techDivName: item.techDivName || '',
                    fileName: item.fileName,
                    filePath: item.filePath || '',
                    csvUpdatedDate: item.csvUpdatedDate.split("T")[0],
                    iconName: item.iconName,
                    iconPath: item.iconPath || '',
                    displayOrder: item.displayOrder,
                    color: item.color,
                    activeFlag: item.activeFlag,
                    actions: true,
            }));

            // 데이터 상태 업데이트
            setData(formattedData.map(item => ({
                ...item,
                id: generateUUID()
            })));
            setIsLoading(false)
        };

        setFile(null);
        onBack();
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
                        placeholder="파일을 선택해주세요."
                        value={file ? file.name : ''}
                        readOnly
                        className="form-input grow px-4 py-2 text-sm border rounded"
                    />
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    id="fileInput"
                    accept=".csv"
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
                <button className="btn btn-primary px-6 py-2 text-sm font-semibold" onClick={handleBackCurrent}>
                    확인
                </button>
            </div>
            <LoadingDialog isOpen={isLoading} />
        </div>
    );
};

export default ChangeFile;
