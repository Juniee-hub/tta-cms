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

interface UploadExcelData {
    uploadExcel: string
    file: File[]
}

export default function AcceptanceAssignmentProposalsUploadAll() {
    const [isError, setIsError] = useState(true);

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

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <MaintenanceSection />
            <TechnicalSpecificationSection />
            <BottomSection isError={isError} />
        </PageContentInnerContainer>
    );
}
