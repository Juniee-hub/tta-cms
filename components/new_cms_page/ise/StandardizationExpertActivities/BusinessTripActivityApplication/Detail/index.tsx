'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

// TODO: 나중에 실제 API로 교체 예정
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

const BusinessTripActivityApplicationDetail = () => {
    const params = useParams();
    const id = params?.id as string;

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            return `출장신청활동_${id ?? ''}`;
        },
    });

    // TODO: 실제 fileId를 API에서 받아와야 함
    // 파일 목록 조회
    const { data: fileListData } = useGetCMSFileList({
        fileId: '0', // 실제 fileId로 교체 필요
    });

    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    const handleFileDownload = (fileId: string, fileName: string) => {
        downloadMutation.mutate({
            fileId,
            type: 'common',
            fileName,
        });
    };

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>출장신청 수요조사 활동신청</Title>
                <h3 className="mt-5 text-lg font-semibold">국제표준화회의 주요 활동 계획</h3>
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
                        <div className="flex flex-wrap gap-3">
                            {fileListData && fileListData.length > 0 ? (
                                fileListData.map((file) => (
                                    <Button
                                        key={file.fileSeq}
                                        width="w-fit"
                                        variant="fileDownloadBlue"
                                        fontWeight="bold"
                                        className="cursor-default px-4 max-w-full"
                                        leftIcon={<Image src="/cms/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
                                    >
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="truncate">{file.orgnFileNm}</span>
                                            <Image
                                                src="/cms/assets/newIcon/download.svg"
                                                alt="download icon"
                                                width={12}
                                                height={13.5}
                                                className="ml-2 flex-shrink-0 cursor-pointer"
                                                onClick={() => handleFileDownload(file.fileSeq.toString(), file.orgnFileNm)}
                                            />
                                        </div>
                                    </Button>
                                ))
                            ) : (
                                <p className="place-content-center text-[#6D7882]">첨부파일 없음</p>
                            )}
                        </div>
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection 
                interStndMetgActPlanSeq={id || ''}
                onPdf={handlePrint}
                isPdfLoading={isProcessing}
            />
        </>
    );
};

export default BusinessTripActivityApplicationDetail;
