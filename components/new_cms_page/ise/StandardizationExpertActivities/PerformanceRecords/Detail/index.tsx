'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from '@/components/new_cms_page/ise/StandardizationExpertActivities/PerformanceRecords/Detail/BottomSection';

const mockData = {
    registrationDate: 'YYYY-MM-DD HH:MM:SS',
    approvalDate: '~ / YYYY-MM-DD HH:MM:SS',
    period: 'YYYY-MM-DD ~ YYYY-MM-DD',
    standardizationOrganization: '공식 : IEC',
    detailType: 'TC69 WG12',
    position: 'Export',
    detailItem: 'IEC 61851-1',
    fileName: '69_WG12_Conv0148 Minutes 14th meeting 2024-03-11-15-FRANKFURT.docx',
};

const PerformanceRecordsDetail = () => {
    return (
        <>
            <section>
                <Title>수임실적</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="등록일">
                        {mockData.registrationDate}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {mockData.approvalDate}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="활동기간">
                        {mockData.period}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="표준화 기구">
                        {mockData.standardizationOrganization}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="세부그룹">
                        {mockData.detailType}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="의장단 직위">
                        {mockData.position}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label={`세부 아이템 \n(그룹명, 워크아이템 명칭)`} className="whitespace-pre-line">
                        {mockData.detailItem}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        {mockData.fileName}
                    </FormField>
                </div>
            </section>

            <BottomSection />
        </>
    );
};

export default PerformanceRecordsDetail;
