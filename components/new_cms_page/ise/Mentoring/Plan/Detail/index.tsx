'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import BottomSection from '@/components/new_cms_page/ise/Mentoring/Plan/Detail/BottomSection';

const mockData = {
    expertInformation: {
        name: '이경훈',
        affiliation: '퓨처플랫폼',
        position: '팀장',
        phone: '010-1234-5678',
        email: 'tta@co.kr',
    },
    menteeInformation: {
        name: '김다은',
        affiliation: '퓨처플랫폼',
        position: '사원',
        phone: '010-1234-5678',
        email: 'tta@co.kr',
    },
    type: {
        main: 'txt',
        detail: 'txt',
    },
};

const MentoringPlanDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];
    const [targetStandardizationOrgType, setTargetStandardizationOrgType] = useState('공식 표준화');
    const checkBoxItems = ['공식 표준화', '사실 표준화', '기타 표준화', '미정 (멘토링 이후 결정)'];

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
                <Title>멘토링 계획 관리</Title>

                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="명장급 전문가 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={mockData.expertInformation.name} />
                        <SubFormField label="소속" value={mockData.expertInformation.affiliation} isFullWidth={false} />
                        <SubFormField label="직위" value={mockData.expertInformation.position} isFullWidth={false} />
                        <SubFormField label="연락처" value={mockData.expertInformation.phone} isFullWidth={false} />
                        <SubFormField label="이메일" value={mockData.expertInformation.email} isFullWidth={false} />
                    </div>
                </div>
                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘티 인적사항" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="성명" value={mockData.menteeInformation.name} />
                        <SubFormField label="소속" value={mockData.menteeInformation.affiliation} isFullWidth={false} />
                        <SubFormField label="직위" value={mockData.menteeInformation.position} isFullWidth={false} />
                        <SubFormField label="연락처" value={mockData.menteeInformation.phone} isFullWidth={false} />
                        <SubFormField label="이메일" value={mockData.menteeInformation.email} isFullWidth={false} />
                    </div>
                </div>

                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="멘토링 분야" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-wrap">
                        <SubFormField label="대분야" value={mockData.type.main} />
                        <SubFormField label="세부분야" value={mockData.type.detail} />
                    </div>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="목표 표준화 기구">
                        <div className="flex *:w-[180px]">
                            {checkBoxItems.map((item) => (
                                <CheckBox key={item} id={item} content={item} isSelected={targetStandardizationOrgType === item} onChange={() => setTargetStandardizationOrgType(item)} />
                            ))}
                        </div>
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                </div>
            </section>

            <BottomSection />
        </>
    );
};

export default MentoringPlanDetail;
