'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { usePathname } from 'next/navigation';
import React, { useState } from 'react';
import CommitteeAuthorization from './CommitteeAuthorization';
import ExpertCommitteeHistory from './ExpertCommitteeHistory';

interface Props {
    children: React.ReactNode;
    state: string;
}

const FormSection = ({ children, state }: Props) => {
    const [isApproved, isUnApproved, isReject] = [state === '승인', state === '미승인', state === '반려'];
    const usePath = usePathname();
    const id = usePath?.split('/').slice(-1)[0];
    // 데이터 조회 ----------------------------------------------------
    const dataFetchEnable = !!id && !isNaN(Number(id));
    const { data: rawData, isLoading } = useQuery({
        queryKey: ['iso-member', 'detail', id],
        queryFn: async () => {
            // CORS 문제 해결을 위해 Next.js 프록시 사용
            const { data } = await axios.get(`/api/iso/memberManage/GetMemberDetails`, {
                params: {
                    no: id,
                },
            });
            return data.result as any;
        },
        enabled: dataFetchEnable,
    });

    const [committeeAuthorizationItems, setCommitteeAuthorizationItems] = useState([
        {
            id: 1,
            dropdown: {
                specializedCommitteeType: 'SC1',
                affiliatedCommitteeType: 'JTC1',
                wg: 'WG1',
                position: '직책1',
            },
            checked: false,
        },
    ]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label={'처리상태'} labelColor="bg-[#ECF2FE]">
                {rawData.useAt}
            </FormField>
            <FormField label={'아이디'} labelColor="bg-[#ECF2FE]">
                {rawData.id}
            </FormField>
            <FormField label={'위원명(한글)'} labelColor="bg-[#ECF2FE]">
                {rawData.departmentKor}
            </FormField>
            <FormField label={'위원명(영문)'} labelColor="bg-[#ECF2FE]">
                {rawData.departmentEng}
            </FormField>
            <FormField label={'소속'} labelColor="bg-[#ECF2FE]">
                {rawData.departmentKor}
            </FormField>
            <FormField label={'소속분야'} labelColor="bg-[#ECF2FE]">
                {rawData.teamFieldRef}
            </FormField>
            <FormField label={'회원 구분'} labelColor="bg-[#ECF2FE]"></FormField>
            <FormField label={'직위'} labelColor="bg-[#ECF2FE]">
                {rawData.jobPosition}
            </FormField>
            <FormField label={'연락처'} labelColor="bg-[#ECF2FE]">
                {rawData.contact}
            </FormField>
            <FormField label={'이메일'} labelColor="bg-[#ECF2FE]">
                {rawData.repEmail}
            </FormField>
            <FormField label={'이력사항'} labelColor="bg-[#ECF2FE]">
                <Button width="w-[139px]" variant="allBlue" fontWeight="bold" className={'cursor-pointer'}>
                    파일 선택
                </Button>
            </FormField>

            {isReject && (
                <FormField label="반려 사유" labelColor="bg-[#ECF2FE]" className="h-48">
                    반려 사유
                </FormField>
            )}
            {(isApproved || isUnApproved) && <CommitteeAuthorization committeeAuthorizationItems={committeeAuthorizationItems} setCommitteeAuthorizationItems={setCommitteeAuthorizationItems} />}
            {isApproved && <ExpertCommitteeHistory />}

            {children}
        </form>
    );
};

export default FormSection;
