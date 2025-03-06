import React, { useRef, useState } from 'react';
import { useApiPortals } from '@/services/icts';
import { DataModelsResponse } from '@/types/icts/types';
import { ManageData } from '../makeDataTab2';
import { generateUUID } from '../components-tab2';
import LoadingDialog from '../../loadding';
import { FormField } from '@/components/common/form/FormField';
import { UpdateFormButton, ListFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';

type ChangeFileProp = {
    onBack: () => void;
    modelId: number | undefined;
    setData: React.Dispatch<React.SetStateAction<any[]>>;
    existFileName?: string;
}

const ChangeFile = ({ onBack, modelId, setData, existFileName }: ChangeFileProp) => {

    const [file, setFile] = useState<any>([]);
    const [activeDeleteFile, setActiveDeleteFile] = useState(false);

    const { updateCSVFile, getModels } = useApiPortals();
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<any>();

    const [isChangeFileModalOpen, setIsChangeFileModalOpen] = useState(false);

    const CheckValidataion = () => {
        if (!file || file.length === 0) {
            setErrors("새롭게 변경하고자 하는 파일을 선택해주세요.");
            return;
        }

        if (file) {
            if (!file[0].name.includes(".csv")) {
                setFile([]);
                setErrors("CSV 파일만 선택해주세요.");
                return;
            }
        }

        if (!modelId) {
            setErrors("유효한 모델 ID를 확인하세요!");
            return;
        }

        setIsChangeFileModalOpen(true);
    }

    const handleBackCurrent = async () => {

        setIsChangeFileModalOpen(false);

        try {
            setIsLoading(true);
    
            const reqDTO = { modelId: modelId as number };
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
                    accept=".csv"
                />
            </div>
            <div className="mt-5 flex justify-center gap-2">
                <ListFormButton text="목록" onClick={onBack} />
                <UpdateFormButton text="변경" onClick={CheckValidataion} />
            </div>
            <LoadingDialog isOpen={isLoading} />

            <CheckModal
                isOpen={isChangeFileModalOpen}
                onClose={() => setIsChangeFileModalOpen(false)}
                title="파일 변경"
                message="파일을 변경하시겠습니까?"
                onConfirm={handleBackCurrent}
                type="etc"
            />  
        </div>
    );
};

export default ChangeFile;
