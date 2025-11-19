'use client';

import FormField from '@/components/new_cms/common/form/FormField';
import FileDownloadButton from '@/components/new_cms/common/FileDownloadButton';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetExpertActResultReportDetail as useGetActResultReportDetail } from '../../hooks';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

interface Props {
    seq: string;
}

const formatDate = (dateString?: string) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' }).replace(/\. /g, '-').replace('.', '');
};

const formatDateRange = (startDate?: string, endDate?: string) => {
    if (!startDate || !endDate) return '-';
    return `${formatDate(startDate)} ~ ${formatDate(endDate)}`;
};

const ActivityReportDetail = ({ seq }: Props) => {
    const { data: detailData, isLoading } = useGetActResultReportDetail({ stndMetgEntReltRptSeq: seq });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData?.nm) {
                return '활동결과 보고';
            }
            return `활동결과_${detailData.nm}`;
        },
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center py-10">
                <p className="text-[#6D7882]">로딩 중...</p>
            </div>
        );
    }

    if (!detailData) {
        return (
            <div className="flex items-center justify-center py-10">
                <p className="text-[#6D7882]">데이터를 불러올 수 없습니다.</p>
            </div>
        );
    }

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>활동결과 보고</Title>
                <h3 className="mt-5 text-lg font-semibold">국제표준화회의 참가 결과보고서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청자</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명" isFullWidth={false}>
                        {detailData.nm}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위" isFullWidth={false}>
                        {detailData.pstn}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속" isFullWidth={false}>
                        {detailData.unit}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처" isFullWidth={false}>
                        {detailData.telNum}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">국제회의</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="표준화 구분" isFullWidth={false}>
                        {detailData.cdNm}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="표준화 기구" isFullWidth={false}>
                        {detailData.orgNm}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의명">
                        {detailData.metgNm}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="회의기간">
                        {formatDateRange(detailData.metgPerdDd1, detailData.metgPerdDd2)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="참가 유형" isFullWidth={false}>
                        {detailData.entType}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">경비 정보</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="등록비" isFullWidth={false}>
                        {detailData.regPay?.toLocaleString()}원
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="은행명" isFullWidth={false}>
                        {detailData.bankNm}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="계좌번호">
                        {detailData.accoNum}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="예금주">
                        {detailData.accoHold}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <li className="ml-5 mt-5 text-base font-semibold">기타</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="요청일" isFullWidth={false}>
                        {formatDate(detailData.reqDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="요청자" isFullWidth={false}>
                        {detailData.reqNmSign}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속기관장">
                        {detailData.reqUnitOrgChf}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <FileDownloadButton fileId={detailData.fileId ?? undefined} type="common" />
                    </FormField>
                </div>
            </section>
            </div>

            <BottomSection onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default ActivityReportDetail;
