'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetExpertsOrganMngDetail } from '../../hooks/useExpertActivitiesQueries';
import { useGetCMSFileList, useDownCMSFile } from '@/components/new_cms_page/ise/common/hooks/useCommonQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

// 날짜 포맷팅 (ISO 8601 -> YYYY-MM-DD HH:mm:ss)
const formatDateTime = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

const ExpertOrgDetail = () => {
    const params = useParams();
    const expUnitOrgUptReqSeq = params?.id as string;

    // 전문가소속기관 상세 조회
    const { data: detailData, isLoading } = useGetExpertsOrganMngDetail({
        expUnitOrgUptReqSeq,
    });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData) {
                return '전문가 소속기관 관리';
            }
            const applicant = detailData.reqNm ? `_${detailData.reqNm}` : '';
            return `전문가소속기관관리${applicant}`;
        },
    });

    // 파일 목록 조회
    const { data: fileList } = useGetCMSFileList({ 
        fileId: detailData?.fileId || '' 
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

    const BeforeAfterField = ({ label, before, after }: { label: string; before: string; after: string }) => {
        return (
            <FormField labelColor="bg-[#D8E5FD]" label={label} className="*:h-full *:!py-0">
                <p className="h-full w-1/2 content-center border-r border-[#E6E8EA] px-5">{before || '-'}</p>
                <p className="h-full w-1/2 content-center pl-[10px] px-5">{after || '-'}</p>
            </FormField>
        );
    };

    if (isLoading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <p className="text-[#6D7882]">로딩 중...</p>
            </div>
        );
    }

    if (!detailData) {
        return (
            <div className="flex h-96 items-center justify-center">
                <p className="text-[#6D7882]">데이터를 찾을 수 없습니다.</p>
            </div>
        );
    }

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>전문가 소속기관 관리</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="전문가 신청일">
                        {formatDateTime(detailData.reqDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {formatDateTime(detailData.apprDd)}
                    </FormField>
                </div>
            </section>

            <section className="mt-8">
                <h3 className="mt-5 text-lg font-semibold">ICT 국제 표준화전문가 소속기관 변경 신청서</h3>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <div className="flex w-full border-b border-[#CDD1D0] bg-[#ECF2FE] *:h-12">
                        <div className="w-[210px] content-center justify-center bg-[#D8E5FD] pl-6 font-bold">구분</div>
                        <div className="flex flex-[1_0_0] items-center justify-center text-center text-[15px] font-bold text-[#052561]">내용</div>
                    </div>
                    <FormField labelColor="bg-[#D8E5FD]" label="신청자">
                        {detailData.reqNm || '-'}
                    </FormField>

                    <div className="flex h-12 w-full border-b border-[#CDD1D0] bg-[#ECF2FE]">
                        <div className="w-[210px] content-center justify-center bg-[#D8E5FD] pl-6 font-bold">내용</div>
                        <div className="flex flex-[1_0_0] items-center justify-center text-center text-[15px] font-bold text-[#052561] *:flex-[1_0_0] *:px-5">
                            <h2>변경 전</h2>
                            <h2>변경 후</h2>
                        </div>
                    </div>
                    <BeforeAfterField label="기관명" before={detailData.uptBefOrgNm} after={detailData.uptAftOrgNm} />
                    <BeforeAfterField label="직위/직책" before={detailData.uptBefPstn} after={detailData.uptAftPstn} />
                    <BeforeAfterField label="연락처" before={detailData.uptBefTelNum} after={detailData.uptAftTelNum} />
                    <BeforeAfterField label="이메일" before={detailData.uptBefEml} after={detailData.uptAftEml} />
                    <FormField labelColor="bg-[#D8E5FD]" label="변경 사유" className="h-[140px]">
                        <p className="h-full w-full overflow-auto px-5 py-3">{detailData.uptResn || '-'}</p>
                    </FormField>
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

            <BottomSection detailData={detailData} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default ExpertOrgDetail;
