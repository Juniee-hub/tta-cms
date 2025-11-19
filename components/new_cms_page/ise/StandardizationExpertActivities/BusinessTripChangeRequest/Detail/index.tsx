'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import BottomSection from './BottomSection';
import { useGetTripChangeApplicationDetail } from '../../hooks';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '.').replace(/\.$/, '');
};

const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate || !endDate) return '-';
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    const nights = diffDays - 1;
    
    return `${formatDate(startDate)} ~ ${formatDate(endDate)} (${nights}박${diffDays}일)`;
};

const BusinessTripChangeRequestDetail = () => {
    const params = useParams();
    const seq = params?.id as string;

    const { data: detail, isLoading } = useGetTripChangeApplicationDetail({ seq });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detail?.nm) {
                return '출장일정 변경 신청';
            }
            return `출장일정변경_${detail.nm}`;
        },
    });
    
    // 파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: detail?.fileId || '' 
    });
    
    // 파일 다운로드
    const downloadMutation = useDownCMSFile();

    const handleFileDownload = (fileInfo: { fileId: number; originalName: string; groupId: number }) => {
        downloadMutation.mutate({
            fileId: String(fileInfo.fileId),
            groupId: String(fileInfo.groupId),
            type: 'common',
            fileName: fileInfo.originalName,
        });
    };

    if (isLoading) {
        return (
            <>
                <Title>출장일정 변경 신청</Title>
                <div className="flex items-center justify-center py-10">
                    <p className="text-[#6D7882]">로딩 중...</p>
                </div>
            </>
        );
    }

    if (!detail) {
        return (
            <>
                <Title>출장일정 변경 신청</Title>
                <div className="flex items-center justify-center py-10">
                    <p className="text-[#6D7882]">데이터를 찾을 수 없습니다.</p>
                </div>
            </>
        );
    }

    const SubFormField = ({ label, value }: { label: string; value: string }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-center text-[15px] text-[#052561]">
                <p className="text-[#1E2124]">{value}</p>
            </FormField>
        );
    };

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>출장일정 변경 신청</Title>
                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="신청자" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <SubFormField label="성명" value={detail.nm} />
                        <SubFormField label="소속" value={detail.unit} />
                        <SubFormField label="직급/직책" value={`${detail.pstn} / ${detail.rank}`} />
                        <SubFormField label="연락처" value={detail.telNum} />
                        <SubFormField label="이메일" value={detail.eml} />
                    </div>
                </div>
                <FormField labelColor="bg-[#D8E5FD]" label="참가 회의체">
                    <div className="w-full text-center">{detail.entMetgNm}</div>
                </FormField>
                <FormField labelColor="bg-[#D8E5FD]" label="참가 회의명">
                    <div className="w-full text-center">{detail.entMetgNm}</div>
                </FormField>
                <div className="flex text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="출장일정" className="h-auto border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <SubFormField label="변경 전" value={formatDateRange(detail.uptBefDd1, detail.uptBefDd2)} />
                        <SubFormField label="변경 후" value={formatDateRange(detail.uptAftDd1, detail.uptAftDd2)} />
                    </div>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        {fileList && fileList.length > 0 ? (
                            <div className="flex flex-col gap-2 p-2">
                                {fileList.map((file) => (
                                    <div key={file.fileId} className="flex items-center gap-2">
                                        <span className="text-[#1E2124]">{file.originalName}</span>
                                        <button
                                            onClick={() => handleFileDownload({
                                                fileId: file.fileId,
                                                originalName: file.originalName,
                                                groupId: file.groupId,
                                            })}
                                            className="text-[#0B50D0] hover:underline"
                                            disabled={downloadMutation.isPending}
                                        >
                                            {downloadMutation.isPending ? '다운로드 중...' : '다운로드'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="p-2 text-center text-[#6D7882]">
                                첨부파일이 없습니다.
                            </div>
                        )}
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection seq={seq} schdStu={detail.schdStu} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default BusinessTripChangeRequestDetail;
