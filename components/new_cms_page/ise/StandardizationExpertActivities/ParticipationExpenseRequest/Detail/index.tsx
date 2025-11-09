'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import FileDownloadButton from '@/components/new_cms/common/FileDownloadButton';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetTripExpensesApplicationDetail } from '../../hooks/useAdditionalActivitiesQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';
import { getParticipationExpenseStatusLabel } from '../statuses';

const ParticipationExpenseRequestDetail = () => {
    const params = useParams();
    const id = params?.id as string;

    // 참가경비 신청 상세 조회
    const { data: detailData, isLoading, error } = useGetTripExpensesApplicationDetail({
        stndMetgEntEpnReqSeq: id,
    });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData?.nm) {
                return '참가경비 신청';
            }
            return `참가경비_${detailData.nm}`;
        },
    });

    if (isLoading) {
        return (
            <>
                <Title>참가경비 신청</Title>
                <div className="mt-5 text-center">로딩 중...</div>
            </>
        );
    }

    if (error || !detailData) {
        return (
            <>
                <Title>참가경비 신청</Title>
                <div className="mt-5 text-center text-red-500">
                    데이터를 불러오는데 실패했습니다.
                </div>
            </>
        );
    }

    // 날짜 포맷 함수
    const formatDate = (dateStr: string) => {
        if (!dateStr) return '-';
        return dateStr.split('T')[0];
    };

    // 날짜 범위 포맷 함수
    const formatDateRange = (start: string, end: string) => {
        if (!start || !end) return '-';
        return `${formatDate(start)} ~ ${formatDate(end)}`;
    };

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>참가경비 신청</Title>
                <h3 className="mt-5 text-lg font-semibold">국제표준화회의 참가 경비 신청서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청자</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {detailData.nm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {detailData.pstn || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속">
                        {detailData.unit || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="처리상태" isFullWidth={false}>
                        {getParticipationExpenseStatusLabel(detailData.stu)}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">신청내용</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의체" isFullWidth={false}>
                        {detailData.metgOrg || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의명" isFullWidth={false}>
                        {detailData.metgNm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="기술분야">
                        {detailData.technologyType || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의기간" isFullWidth={false}>
                        {formatDateRange(detailData.metgPerdDd1, detailData.metgPerdDd2)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="출장기간" isFullWidth={false}>
                        {formatDateRange(detailData.perdDd1, detailData.perdDd2)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의장소">
                        {detailData.metgPlac || '-'}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FileDownloadButton fileId={detailData.fileId} type="common" />
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="개인계좌 지급 신청">
                        <FileDownloadButton fileId={detailData.personalAccountFileId} type="common" />
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection 
                requestSeq={detailData.stndMetgEntEpnReqSeq}
                currentStatus={detailData.stu}
                onPdf={handlePrint} 
                isPdfLoading={isProcessing} 
            />
        </>
    );
};

export default ParticipationExpenseRequestDetail;
