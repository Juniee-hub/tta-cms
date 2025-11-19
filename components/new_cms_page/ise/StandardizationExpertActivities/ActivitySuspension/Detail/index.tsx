'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetActStopDetail } from '../../hooks/useExpertActivitiesQueries';
import { useDetailPrint } from '@/components/new_cms_page/ise/common/hooks/useDetailPrint';

const ActivitySuspensionDetail = () => {
    const params = useParams();
    const expDropReqSeq = params?.id as string;

    const { data: detailData, isLoading } = useGetActStopDetail({ expDropReqSeq });

    const { contentRef, handlePrint, isProcessing } = useDetailPrint<HTMLDivElement>({
        documentTitle: () => {
            if (!detailData?.nm) {
                return '활동중지';
            }
            return `활동중지_${detailData.nm}`;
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

    // 첨부파일 처리 (fileId가 있을 경우)
    const files: File[] = [];
    // TODO: 실제 파일 다운로드 구현 필요

    return (
        <>
            <div ref={contentRef}>
            <section>
                <Title>활동중지</Title>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="전문가 신청일">
                        {formatDate(detailData.reqDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="승인일">
                        {formatDate(detailData.apprDd)}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <h3 className="mt-[34px] text-lg font-semibold">전문가 탈퇴 신청서</h3>
                <li className="ml-5 mt-5 text-base font-semibold">신청인</li>
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="성명">
                        {detailData.nm || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="소속">
                        {detailData.unit || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="직위">
                        {detailData.pstn || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="연락처">
                        {detailData.telNum || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="이메일">
                        {detailData.eml || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE] text-[#052561]" label="활동중단 사유" className="h-[140px]">
                        {detailData.actStopResn || '-'}
                    </FormField>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="요청일">
                        {formatDate(detailData.reqDd)}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="요청자 서명">
                        {detailData.reqNmSign || '-'}
                    </FormField>
                    <FormField labelColor="bg-[#ECF2FE]" label="요청 기관 책임자">
                        {detailData.reqUnitOrgChf || '-'}
                    </FormField>
                </div>
            </section>

            {detailData.fileId && (
                <section className="mt-5">
                    <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                        <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                            <FilePicker 
                                name="files" 
                                isDisabled 
                                selectedFiles={files} 
                                hasPickerButton={false} 
                                isDownloadOnly 
                                isDownload 
                            />
                        </FormField>
                    </div>
                </section>
            )}
            </div>

            <BottomSection expDropReqSeq={expDropReqSeq} onPdf={handlePrint} isPdfLoading={isProcessing} />
        </>
    );
};

export default ActivitySuspensionDetail;
