'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetMandatoryPerformanceDetail } from '../../hooks/useExpertActivitiesQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

const PerformanceRecordsDetail = () => {
    const params = useParams();
    const seq = params?.id as string;

    const { data: detailData, isLoading } = useGetMandatoryPerformanceDetail({ seq });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData?.stndOrgNm) {
                return '수임실적';
            }
            return `수임실적_${detailData.stndOrgNm}`;
        },
    });

    if (isLoading) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p>로딩 중...</p>
            </div>
        );
    }

    if (!detailData) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <p>데이터를 찾을 수 없습니다.</p>
            </div>
        );
    }

    // 날짜 포맷팅
    const formatDate = (dateString: string | null) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        return date.toLocaleString('ko-KR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    };

    const formatDateOnly = (dateString: string | null) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('ko-KR');
    };

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>수임실적</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="등록일">
                        {formatDate(detailData.regDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {formatDate(detailData.apprDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="활동기간">
                        {detailData.actPerdDd1 && detailData.actPerdDd2
                            ? `${formatDateOnly(detailData.actPerdDd1)} ~ ${formatDateOnly(detailData.actPerdDd2)}`
                            : '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="표준화 기구">
                        {detailData.stndOrgNm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="세부그룹">
                        {detailData.metgNm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="의장단 직위">
                        {detailData.pstn || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label={`세부 아이템 \n(그룹명, 워크아이템 명칭)`} className="whitespace-pre-line">
                        {detailData.reptStndAct || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="증빙 데이터">
                        {detailData.prfData || '-'}
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection seq={seq} currentStatus={detailData.stu} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default PerformanceRecordsDetail;
