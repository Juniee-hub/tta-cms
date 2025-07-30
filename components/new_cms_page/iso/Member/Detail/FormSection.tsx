'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import CommitteeAuthorization from './CommitteeAuthorization';
import ExpertCommitteeHistory from './ExpertCommitteeHistory';

interface Props {
    children: React.ReactNode;
}

const mockData = {
    state: '미승인',
    id: '아이디명',
    nameKo: '위원명',
    nameEn: '위원명',
    organization: '소속명',
    organizationField: '소속분야명',
    memberType: '회원 구분명',
    position: '직위명',
    phone: '연락처',
    email: '이메일(수정불가)',
    file: new File([], '첨부파일.pdf'),
};

const keyMapping = {
    state: '처리상태',
    id: '아이디',
    nameKo: '위원명(한글)',
    nameEn: '위원명(영문)',
    organization: '소속',
    organizationField: '소속분야',
    memberType: '회원 구분',
    position: '직위',
    phone: '연락처',
    email: '이메일',
    file: '이력사항',
};

const FormSection = ({ children }: Props) => {
    const [committeeAuthorizationItems, setCommitteeAuthorizationItems] = useState([
        {
            id: 1,
            dropdown: {
                specializedCommitteeType: 'SC1',
                affiliatedCommitteeType: 'JTC1',
                wg: 'WG1',
                position: '직책1',
            },
        },
    ]);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            {Object.entries(mockData).map(([key, value]) =>
                key === 'file' ? (
                    <FormField key={key} label={keyMapping[key as keyof typeof keyMapping]} labelColor="bg-[#ECF2FE]">
                        <FilePicker name={key} hasPickerButton={false} selectedFiles={[value as File]} isDownloadOnly isDownload />
                    </FormField>
                ) : (
                    <FormField key={key} label={keyMapping[key as keyof typeof keyMapping]} labelColor="bg-[#ECF2FE]">
                        {value.toString()}
                    </FormField>
                )
            )}
            <CommitteeAuthorization committeeAuthorizationItems={committeeAuthorizationItems} setCommitteeAuthorizationItems={setCommitteeAuthorizationItems} />
            <ExpertCommitteeHistory />
            {children}
        </form>
    );
};

export default FormSection;
