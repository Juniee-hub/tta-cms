'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/BusinessTripChangeRequest/Detail/BottomSection';

const mockData = {
    applicant: {
        name: '김다은',
        affiliation: '테스트',
        position: '직급',
        phone: '연락처',
        email: '이메일',
    },
    meetingOrganization: '테스트',
    meetingName: '테스트',
    periodBefore: '2024.09.04 ~ 2024.09.04 (2박3일)',
    periodAfter: '2024.09.14 ~ 2024.09.24 (8박10일)',
};

const ParticipationExpenseRequestDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    const SubFormField = ({ label, value }: { label: string; value: string }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-center text-[15px] text-[#052561]">
                <p className="text-[#1E2124]">{value}</p>
            </FormField>
        );
    };

    return (
        <>
            <section>
                <Title>출장 변경 신청</Title>
                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="신청자" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <SubFormField label="성명" value={mockData.applicant.name} />
                        <SubFormField label="소속" value={mockData.applicant.affiliation} />
                        <SubFormField label="직급/직책" value={mockData.applicant.position} />
                        <SubFormField label="연락처" value={mockData.applicant.phone} />
                        <SubFormField label="이메일" value={mockData.applicant.email} />
                    </div>
                </div>
                <FormField labelColor="bg-[#D8E5FD]" label="참가 회의체">
                    <div className="w-full text-center">{mockData.meetingOrganization}</div>
                </FormField>
                <FormField labelColor="bg-[#D8E5FD]" label="참가 회의명">
                    <div className="w-full text-center">{mockData.meetingOrganization}</div>
                </FormField>
                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="출장일정" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <SubFormField label="변경 전" value={mockData.periodBefore} />
                        <SubFormField label="변경 후" value={mockData.periodAfter} />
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
        </>
    );
};

export default ParticipationExpenseRequestDetail;
