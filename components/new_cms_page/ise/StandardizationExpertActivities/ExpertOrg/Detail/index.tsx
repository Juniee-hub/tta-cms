'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/ExpertOrg/Detail/BottomSection';

const mockData = {
    default: {
        applicationDate: 'YYYY-MM-DD HH:MM:SS',
        approvalDate: 'YYYY-MM-DD HH:MM:SS',
    },
    ict: {
        name: 'txt',
        orgNameBefore: 'txt',
        orgNameAfter: 'txt',
        positionBefore: 'txt',
        positionAfter: 'txt',
        phoneBefore: 'txt',
        phoneAfter: 'txt',
        emailBefore: 'txt',
        emailAfter: 'txt',
        note: 'txt',
    },
};

type FormWrapperType = {
    children: React.ReactNode;
    className?: string;
    hasBorder?: boolean;
};

const ExpertOrgDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    const BeforeAfterField = ({ label, before, after }: { label: string; before: string; after: string }) => {
        return (
            <FormField labelColor="bg-[#D8E5FD]" label={label} className="*:h-full *:!py-0">
                <p className="h-full w-1/2 content-center border-r border-[#E6E8EA]">{before}</p>
                <p className="h-full w-1/2 content-center pl-[10px]">{after}</p>
            </FormField>
        );
    };

    return (
        <>
            <section>
                <Title>전문가 소속기관 관리</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="전문가 신청일">
                        {mockData.default.applicationDate}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {mockData.default.approvalDate}
                    </FormField>
                </div>
            </section>

            <section className="mt-8">
                <h3 className="mt-5 text-lg font-semibold">ICT 국제 표준화전문가 소속기관 변경 신청서</h3>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <div className="flex w-full border-b border-[#CDD1D0] bg-[#ECF2FE] *:h-12">
                        <div className="w-[210px] content-center justify-center bg-[#D8E5FD] pl-6 font-bold ">구분</div>
                        <div className="flex flex-[1_0_0] items-center justify-center  text-center text-[15px] font-bold text-[#052561]">내용</div>
                    </div>
                    <FormField labelColor="bg-[#D8E5FD]" label="신청자">
                        {mockData.ict.name}
                    </FormField>

                    <div className="flex h-12 w-full border-b border-[#CDD1D0] bg-[#ECF2FE]">
                        <div className="w-[210px] content-center justify-center bg-[#D8E5FD] pl-6 font-bold ">내용</div>
                        <div className="flex flex-[1_0_0] items-center justify-center  text-center text-[15px] font-bold text-[#052561] *:flex-[1_0_0] *:px-5">
                            <h2>변경 전</h2>
                            <h2>변경 후</h2>
                        </div>
                    </div>
                    <BeforeAfterField label="기관명" before={mockData.ict.orgNameBefore} after={mockData.ict.orgNameAfter} />
                    <BeforeAfterField label="직위/직책" before={mockData.ict.positionBefore} after={mockData.ict.positionAfter} />
                    <BeforeAfterField label="연락처" before={mockData.ict.phoneBefore} after={mockData.ict.phoneAfter} />
                    <BeforeAfterField label="이메일" before={mockData.ict.emailBefore} after={mockData.ict.emailAfter} />
                    <FormField labelColor="bg-[#D8E5FD]" label="변경 사유" className="h-[140px]">
                        <p className="h-full w-full">{mockData.ict.note}</p>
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

export default ExpertOrgDetail;
