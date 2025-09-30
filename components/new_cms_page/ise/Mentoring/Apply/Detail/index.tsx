'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import BottomSection from '@/components/new_cms_page/ise/Mentoring/Apply/Detail/BottomSection';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import MentorModalContent from '@/components/new_cms_page/ise/Mentoring/Apply/Detail/MentorModalContent';

const mockData = {
    applicant: {
        name: '이경훈',
        birth: '2024-08-08',
        affiliation: '퓨처플랫폼',
        position: '직급',
        address: '우편번호: 12345 \n 주소: txt \n 상세주소: txt',
        phone: '010',
        email: '이메일',
    },
    type: {
        mainType: 'txt',
        detailType: 'txt',
        targetStandardizationOrg: 'txt',
        frist: 'txt',
        second: 'txt',
    },
    category: 'level 3 \n 에디터 양성',
    meetingName: '테스트',
    periodBefore: '2024.09.04 ~ 2024.09.04 (2박3일)',
    periodAfter: '2024.09.14 ~ 2024.09.24 (8박10일)',
};

const MentoringApplyDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];
    const [searchMentorValue, setSearchMentorValue] = useState('');
    const [isMentorModalOpen, setIsMentorModalOpen] = useState(false);

    const SubFormField = ({ label, value, isFullWidth = true }: { label: string; value: string; isFullWidth?: boolean }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-center text-[15px] text-[#052561]" isFullWidth={isFullWidth}>
                <p className="whitespace-pre-line text-left text-[#1E2124]">{value}</p>
            </FormField>
        );
    };

    return (
        <>
            <section>
                <Title>멘토링 신청 관리</Title>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormField label="지정 멘토">
                        <Input name="searchValue" placeholder="검색어를 입력하세요." className="mr-[10px] w-[520px]" value={searchMentorValue} onChange={(e) => setSearchMentorValue(e.target.value)} />
                        <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={() => setIsMentorModalOpen(true)}>
                            검색
                        </Button>
                    </FormField>
                </div>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 신청자 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={mockData.applicant.name} isFullWidth={false} />
                        <SubFormField label="생년월일" value={mockData.applicant.birth} isFullWidth={false} />
                        <SubFormField label="소속" value={mockData.applicant.affiliation} isFullWidth={false} />
                        <SubFormField label="직위" value={mockData.applicant.position} isFullWidth={false} />
                        <SubFormField label="주소" value={mockData.applicant.address} />
                        <SubFormField label="연락처" value={mockData.applicant.phone} isFullWidth={false} />
                        <SubFormField label="이메일" value={mockData.applicant.email} isFullWidth={false} />
                    </div>
                </div>
                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 분야" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="대분류" value={mockData.type.mainType} />
                        <SubFormField label="세부분야" value={mockData.type.detailType} />
                        <SubFormField label="목표 표준화 기구" value={mockData.type.targetStandardizationOrg} />
                        <SubFormField label="1지망" value={mockData.type.frist} isFullWidth={false} />
                        <SubFormField label="2지망" value={mockData.type.second} isFullWidth={false} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 신청 내용" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="멘토링 구분" value={mockData.category} />
                    </div>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                </div>
            </section>

            <BottomSection />
            <ModalLayout title="지정 멘토 검색" width="w-[1228px]" isOpen={isMentorModalOpen} onClose={() => setIsMentorModalOpen(false)}>
                <MentorModalContent onClose={() => setIsMentorModalOpen(false)} setSearchMentorValue={setSearchMentorValue} />
            </ModalLayout>
        </>
    );
};

export default MentoringApplyDetail;
