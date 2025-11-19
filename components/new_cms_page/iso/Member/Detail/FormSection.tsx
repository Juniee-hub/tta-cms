'use client';

import LoadingDialog from '@/components/common/form/Loading';
import FormField from '@/components/new_cms/common/form/FormField';
import Button from '@/components/ui/new-cms/Button';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import CommitteeAuthorization from './CommitteeAuthorization';
import ExpertCommitteeHistory from './ExpertCommitteeHistory';
import { useMemberDetail } from '../hooks/useMember';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

interface Props {
    children: React.ReactNode;
    state: string;
}

const FormSection = ({ children, state }: Props) => {
    const [isApproved, isUnApproved, isReject] = [state === '승인', state === '미승인', state === '반려'];
    const usePath = usePathname();
    const id = usePath?.split('/').slice(-1)[0];
    const { getFileList } = useIsoCmsCommonApi();
    
    // 데이터 조회 - 새로운 API 훅 사용
    const dataFetchEnable = !!id && !isNaN(Number(id));
    const { data: rawData, isLoading } = useMemberDetail(
        { no: id || '' },
        dataFetchEnable
    );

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
    
    const [fileList, setFileList] = useState<FileInfo[]>([]);
    const [isLoadingFiles, setIsLoadingFiles] = useState(false);

    // 파일 목록 조회
    useEffect(() => {
        const fetchFileList = async () => {
            if (id && dataFetchEnable) {
                setIsLoadingFiles(true);
                try {
                    const result = await getFileList({
                        groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                        fileId: id,
                    });
                    if (result.files) {
                        setFileList(result.files);
                    }
                } catch (error) {
                    console.error('파일 목록 조회 실패:', error);
                } finally {
                    setIsLoadingFiles(false);
                }
            }
        };
        
        fetchFileList();
    }, [id, dataFetchEnable]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;
    if (!rawData) return <div>데이터를 불러올 수 없습니다.</div>;

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label={'처리상태'} labelColor="bg-[#ECF2FE]">
                {rawData?.useAt}
            </FormField>
            <FormField label={'아이디'} labelColor="bg-[#ECF2FE]">
                {rawData?.id}
            </FormField>
            <FormField label={'위원명(한글)'} labelColor="bg-[#ECF2FE]">
                {rawData?.name}
            </FormField>
            <FormField label={'위원명(영문)'} labelColor="bg-[#ECF2FE]">
                {rawData?.cmtEngLastName} {rawData?.cmtEngFirstName}
            </FormField>
            <FormField label={'소속'} labelColor="bg-[#ECF2FE]">
                {rawData?.departmentKor}
            </FormField>
            <FormField label={'소속분야'} labelColor="bg-[#ECF2FE]">
                {rawData?.teamFieldRef}
            </FormField>
            <FormField label={'회원 구분'} labelColor="bg-[#ECF2FE]"></FormField>
            <FormField label={'직위'} labelColor="bg-[#ECF2FE]">
                {rawData?.jobPosition}
            </FormField>
            <FormField label={'연락처'} labelColor="bg-[#ECF2FE]">
                {rawData?.contact}
            </FormField>
            <FormField label={'이메일'} labelColor="bg-[#ECF2FE]">
                {rawData?.repEmail}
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
            {isApproved && <ExpertCommitteeHistory userId={rawData?.id} />}

            {children}
        </form>
    );
};

export default FormSection;
