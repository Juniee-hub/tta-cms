'use client';

import FormLabel from '@/components/new_cms/common/form/FormLabel';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/ExpertOrg/Detail/BottomSection';

const mockData = {
    ict: {
        name: 'txt',
        affiliation: 'txt',
        affiliationType: 'txt',
        position: 'txt',
    },
    default: {
        standardizationOrgName: '',
        standardizationName: '',
        standardizationCommitteeName: '표준화 위원회형',
        meetingDate: '2024.08.24',
        meetingPurpose: '국제표준회의',
    },
};

const AnnualActivityPlanDetail = () => {
    const mockFile = new File([new Blob(['hello world'], { type: 'image/jpeg' })], '첨부파일.jpg', { type: 'image/jpeg' });
    const files = [mockFile];

    const SubFormField = ({ label, value }: { label: string; value: string }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-[15px] text-[#052561]">
                <p className="text-[#1E2124]">{value}</p>
            </FormField>
        );
    };

    const TableRow = () => {
        return (
            <tr className="*:text-[15px]">
                <td className="flex flex-col gap-[6px] border-r border-[#CDD1D0] text-start">
                    <p>공식: {mockData.default.standardizationOrgName}</p>
                    <p>사실: {mockData.default.standardizationName}</p>
                </td>
                <td className="border-r border-[#CDD1D0] text-center">{mockData.default.standardizationCommitteeName}</td>
                <td className="border-r border-[#CDD1D0] text-center">{mockData.default.meetingDate}</td>
                <td className="text-center">{mockData.default.meetingPurpose}</td>
            </tr>
        );
    };

    return (
        <>
            <section>
                <Title>연간 활동 계획서</Title>
                <li className="ml-5 mt-5 text-lg font-semibold">ICT 국제표준화전문가 n년 활동보고 및 n년 계획서</li>
                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="인적사항" className="h-[130px] border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <div className="flex">
                            <SubFormField label="성명" value={mockData.ict.name} />
                            <SubFormField label="소속" value={mockData.ict.affiliation} />
                        </div>
                        <div className="flex">
                            <SubFormField label="소속부서" value={mockData.ict.affiliationType} />
                            <SubFormField label="직위" value={mockData.ict.position} />
                        </div>
                    </div>
                </div>
            </section>

            <section className="mt-8">
                <li className="ml-5 mt-5 text-lg font-semibold">국제표준화회의 참가계획</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <table className="w-full text-[15px]">
                        <thead>
                            <tr className="h-12 text-center font-bold text-[#052561] *:bg-[#ECF2FE] *:text-[15px]">
                                <th>표준화 기구명</th>
                                <th>표준화 위원회명</th>
                                <th>회의일자</th>
                                <th>참가목적</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({ length: 3 }, (_, i) => (
                                <TableRow key={i} />
                            ))}
                        </tbody>
                    </table>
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

export default AnnualActivityPlanDetail;
