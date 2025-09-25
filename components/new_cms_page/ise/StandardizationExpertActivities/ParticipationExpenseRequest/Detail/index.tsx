'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/ParticipationExpenseRequest/Detail/BottomSection';

const mockData = {
    applicant: {
        name: '김다은',
        position: '직위',
        affiliation: '퓨처플랫폼',
    },
    applicationContent: {
        meetingOrganization: 'IUT-T SG13',
        meetingName: 'test',
        technologyType: '6대 디지털 혁신 기술분야',
        period: '2024.08.06',
        businessTripPeriod: '2024.08.26 (3박4일)',
        meetingPlace: '지역/국가/도시',
    },
};

const ParticipationExpenseRequestDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    return (
        <>
            <section>
                <Title>참가경비 신청</Title>
                <h3 className="mt-5 text-lg font-semibold">국제표준화회의 참가 경비 신청서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청자</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {mockData.applicant.name}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {mockData.applicant.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속">
                        {mockData.applicant.affiliation}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">신청내용</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의체" isFullWidth={false}>
                        {mockData.applicationContent.meetingOrganization}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의명" isFullWidth={false}>
                        {mockData.applicationContent.meetingName}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="기술분야">
                        {mockData.applicationContent.technologyType}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의기간" isFullWidth={false}>
                        {mockData.applicationContent.period}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="출장기간" isFullWidth={false}>
                        {mockData.applicationContent.businessTripPeriod}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의장소">
                        {mockData.applicationContent.meetingPlace}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="개인계좌 지급 신청">
                        <FilePicker name="files" isDisabled selectedFiles={files} hasPickerButton={false} isDownloadOnly isDownload />
                    </FormField>
                </div>
            </section>

            <BottomSection />
        </>
    );
};

export default ParticipationExpenseRequestDetail;
