'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/ActivitySuspension/Detail/BottomSection';

const mockData = {
    applicationDate: 'YYYY-MM-DD HH:MM:SS',
    approvalDate: '~ / YYYY-MM-DD HH:MM:SS',
    applicant: {
        name: 'test',
        affiliation: 'test',
        position: 'test',
        phone: 'test',
        email: 'test@co.kr',
        reason: 'txt',
    },
};

const ActivitySuspensionDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <section>
                <Title>활동중지</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="전문가 신청일">
                        {mockData.applicationDate}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {mockData.approvalDate}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <h3 className="mt-[34px] text-lg font-semibold">전문가 탈퇴 신청서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청인</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명">
                        {mockData.applicant.name}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속">
                        {mockData.applicant.affiliation}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위">
                        {mockData.applicant.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처">
                        {mockData.applicant.phone}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="이메일">
                        {mockData.applicant.email}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="활동중단 사유" className="h-[140px]">
                        {mockData.applicant.reason}
                    </FormField>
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

export default ActivitySuspensionDetail;
