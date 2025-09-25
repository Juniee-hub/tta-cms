'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/ActivityReport/Detail/BottomSection';

const mockData = {
    applicant: {
        name: '김다은',
        position: '직위',
        affiliation: '퓨처플랫폼',
        phone: 'text',
    },
    meetingName: 'test',
    period: '2024.09.04 ~ 2024.09.04 (2박3일)',
};

const ActivityReportDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <section>
                <Title>활동결과 보고</Title>
                <h3 className="mt-5 text-lg font-semibold">국제표준화회의 참가 결과보고서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청자</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {mockData.applicant.name}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {mockData.applicant.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속" isFullWidth={false}>
                        {mockData.applicant.affiliation}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처" isFullWidth={false}>
                        {mockData.applicant.phone}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">국제회의</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의명">
                        {mockData.meetingName}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의기간">
                        {mockData.period}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="출장지원경비신청서">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="표준교류 활동비 사용내역서">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                </div>
            </section>

            <BottomSection />
        </>
    );
};

export default ActivityReportDetail;
