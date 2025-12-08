'use client';
import { useState } from 'react';
import { PageContentInnerContainer } from '@/components/new_cms/stc/container';
import Title from '@/components/ui/new-cms/Title';
import MaintenanceSection from './MaintenanceSection';
import TechnicalSpecificationSection from './TechnicalSpecificationSection';
import BottomSection from './BottomSection';
import { useMutation } from '@tanstack/react-query';
import axios from '@/lib/axios';

const TITLE = `과제제안접수처리`;

export interface UploadExcelData {
    uploadExcel: File | null
    file: File[]
}


export default function AcceptanceAssignmentProposalsUploadAll() {
    const [isError, setIsError] = useState(true);
    const [uploadExcelData, setUploadExcelData] = useState<UploadExcelData>({
        uploadExcel: null,
        file: []
    });

    const { mutateAsync: uploadExcel } = useMutation({
        mutationFn: async (data: UploadExcelData) => {
            const formData = new FormData();
            Object.entries(data).map(([key, value]) => {
                if (key === 'file') {
                    value.forEach((item) => {
                        formData.append('file', item)
                    })
                }
                else {
                    formData.append(key, value)
                }
            })


            const apiUrl = `${process.env.NEXT_PUBLIC_STC_API_URL}/standard/submit-proposal/dtl/upload-excel`;
            const response = await axios.post(apiUrl, formData);
            return response.data;
        }
    })

    const onSave = async () => {
        try {
            const response = await uploadExcel(uploadExcelData);
            window.alert(response.header.message)
        } catch (error) {
            console.error(error);
            setIsError(true);
        }
    }

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MaintenanceSection uploadExcelData={uploadExcelData} setUploadExcelData={setUploadExcelData} />
            <TechnicalSpecificationSection />
            <BottomSection isError={isError} onSave={onSave} />
        </PageContentInnerContainer>
    );
}
