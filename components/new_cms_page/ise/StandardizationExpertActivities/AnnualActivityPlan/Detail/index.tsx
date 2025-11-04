'use client';

import { useParams } from 'next/navigation';
import FormLabel from '@/components/new_cms/common/form/FormLabel';
import FormField from '@/components/new_cms/common/form/FormField';
import FilePicker from '@/components/new_cms/common/FilePicker';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import { useGetAnnualActivityPlanDetail } from '../../hooks/useAdditionalActivitiesQueries';

// 날짜 포맷팅 (ISO 8601 -> YYYY.MM.DD)
const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
};

const AnnualActivityPlanDetail = () => {
    const params = useParams();
    const yyActPlanSeq = params?.id as string;

    // 연간 활동 계획서 상세 조회
    const { data: detailData, isLoading } = useGetAnnualActivityPlanDetail({
        yyActPlanSeq,
    });

    const SubFormField = ({ label, value }: { label: string; value: string }) => {
        return (
            <FormField labelColor="bg-[#ECF2FE]" label={label} className="text-[15px] text-[#052561]">
                <p className="text-[#1E2124]">{value || '-'}</p>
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

    const baseData = detailData.annualActivityPlanDetailBASEDTO;
    const planList = detailData.annualActivityPlanDetailPLANDTOList || [];

    // TODO: 실제 파일 데이터로 교체 필요
    const files: File[] = [];

    return (
        <>
            <section>
                <Title>연간 활동 계획서</Title>
                <li className="ml-5 mt-5 text-lg font-semibold">ICT 국제표준화전문가 {baseData.yy}년 활동보고 및 계획서</li>
                <div className="mt-4 flex border-t border-[#052561] text-[15px]">
                    <FormLabel labelColor="bg-[#D8E5FD]" label="인적사항" className="h-[130px] border-b border-[#CDD1D0]" />
                    <div className="flex flex-1 flex-col">
                        <div className="flex">
                            <SubFormField label="성명" value={baseData.nm} />
                            <SubFormField label="소속" value={baseData.unit} />
                        </div>
                        <div className="flex">
                            <SubFormField label="소속부서" value={baseData.dept} />
                            <SubFormField label="직위" value={baseData.pstn} />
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
                                <th className="border-r border-[#CDD1D0]">표준화 기구명</th>
                                <th className="border-r border-[#CDD1D0]">표준화 위원회명</th>
                                <th className="border-r border-[#CDD1D0]">회의일자</th>
                                <th>참가목적</th>
                            </tr>
                        </thead>
                        <tbody>
                            {planList.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="h-40 text-center text-[#6D7882]">
                                        데이터가 없습니다.
                                    </td>
                                </tr>
                            ) : (
                                planList.map((plan, index) => (
                                    <tr key={index} className="border-b border-[#CDD1D0] *:py-3 *:text-[15px]">
                                        <td className="border-r border-[#CDD1D0] px-4 text-start">
                                            <p>{plan.cdNm}: {plan.orgNm}</p>
                                        </td>
                                        <td className="border-r border-[#CDD1D0] px-4 text-center">{plan.interComtNm}</td>
                                        <td className="border-r border-[#CDD1D0] px-4 text-center">
                                            {formatDate(plan.metgDd)} ~ {formatDate(plan.metgDd2)}
                                        </td>
                                        <td className="px-4 text-center">{plan.entObj}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="mt-5">
                <div className="mt-4 flex flex-wrap border-t border-[#052561] text-[15px]">
                    <FormField labelColor="bg-[#ECF2FE]" label="활동 계획">
                        <div className="whitespace-pre-wrap px-5 py-3">{baseData.actPlan || '-'}</div>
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

export default AnnualActivityPlanDetail;
