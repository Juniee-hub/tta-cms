import React, { useRef, useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { DataModelsResponse } from '@/types/icts/types';
import { ManageData } from '../makeDataTab2';
import { generateUUID } from '../components-tab2';
import LoadingDialog from '../../loadding';
import { FormField } from '@/components/common/form/FormField';
import { UpdateFormButton, ListFormButton } from '@/components/common/button/form';

type ChangeFileProp = {
    onBack: () => void;
    modelId: number | undefined;
    setData: React.Dispatch<React.SetStateAction<any[]>>;
    existFileName?: string;
}

const ChangeFile = ({ onBack, modelId, setData, existFileName }: ChangeFileProp) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<any>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);

    const { updateCSVFile, getModels } = useApiPortals();
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<any>();

    const handleBackCurrent = async () => {
        if (!file || !modelId) {
            setErrors("유효한 파일을 선택하거나 모델 ID를 확인하세요!");
            return;
        }

        try {
            setIsLoading(true);
    
            const reqDTO = { modelId };
            const response = await updateCSVFile(file, reqDTO);
    
            if (!response || response.status === 400) {
                throw new Error("CSV를 업데이트하는 중에 오류가 발생했습니다. 파일 또는 모델 ID를 확인하세요.");
            }
    
            const modelsResponse = await getModels({ upCodeId: 112 }) as unknown as DataModelsResponse[];
            
            console.log(modelsResponse);
            
            const formattedData: ManageData[] = modelsResponse
                .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                .map((item) => ({
                    modelId: item.modelId,
                    techDivId: item.techDivId,
                    techDivName: item.techDivName || '',
                    fileName: item.fileName,
                    filePath: item.filePath || '',
                    csvUpdatedDate: item.csvUpdatedDate ? item.csvUpdatedDate.split("T")[0] : '',
                    iconName: item.iconName,
                    iconPath: item.iconPath || '',
                    displayOrder: item.displayOrder,
                    color: item.color,
                    activeFlag: item.activeFlag,
                    actions: true,
                }));
    
            setData(formattedData.map(item => ({
                ...item,
                id: generateUUID()
            })));
        } catch (error: any) {
            console.error("err:", error);
            alert(error.message);
        } finally {
            setIsLoading(false);
            setFile(null);
            onBack();
        }
    };

    const [deleteFileIds, setDeleteFileIds] = useState<number[]>([]);
    const handleSetFileDeleteIds = (fileId: number) => {
        setDeleteFileIds([...deleteFileIds, fileId]);
        setFile((prevFiles) => prevFiles.filter((file: any) => file.fileId !== fileId));
    };


    return (
        <div className="pt-5">
            <h2 className="mb-4 text-lg font-semibold">데이터 파일 변경</h2>
            <div className="w-1/2 items-center">
                <FormField.FileAttachmentForm
                    files={file}
                    setFiles={setFile}
                    activeDeleteFile={activeDeleteFile}
                    setActiveDeleteFile={setActiveDeleteFile}
                    handleSetFileDeleteIds={handleSetFileDeleteIds}
                    error={errors}
                    placeholder={existFileName ? existFileName : '파일을 선택해주세요.'}
                    showFileName={true}
                    onlyOneFile={true}
                    accept=".csv, .xlsx, .xls"
                />
                {/* <label htmlFor="attachment" className="w-24 shrink-0 sm:w-32">
                    첨부파일
                </label>
                <button
                    type="button"
                    className="tta-btn tta-btn--md tta-btn-primary w-32"
                    onClick={handleUploadClick}
                >
                    파일첨부
                </button>
                <div className="grid grid-cols-1 w-full items-center">
                    <input
                        type="text"
                        id="attachment"
                        placeholder="파일을 선택해주세요."
                        value={file ? file.name : ''}
                        readOnly
                        className={`form-input grow px-4 py-2 text-sm border rounded ${errors?"!border-red-500 mt-6":""}`}
                    />
                    {errors && <span className="mt-1 text-sm justify-start text-red-500">{errors}</span>}
                </div>
                <input
                    type="file"
                    ref={fileInputRef}
                    id="fileInput"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                /> */}
            </div>
            <div className="mt-5 flex justify-center gap-2">
                <ListFormButton text="목록" onClick={onBack} />
                <UpdateFormButton text="변경" onClick={handleBackCurrent} />
            </div>
            <LoadingDialog isOpen={isLoading} />
        </div>
    );
};

export default ChangeFile;
