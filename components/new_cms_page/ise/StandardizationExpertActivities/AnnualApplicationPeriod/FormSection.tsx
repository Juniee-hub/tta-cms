'use client';

import { useState, useEffect } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import { useGetAnnualApplicationPeriod, useInsertAnnualApplicationPeriod } from '../hooks/useExpertActivitiesQueries';
import { useToast } from '@/hooks/use-toast';

const FormSection = () => {
    const [selectedYear, setSelectedYear] = useState<string>('선택');
    const [formData, setFormData] = useState<{
        expStndPerd1?: Date;
        expStndPerd2?: Date;
        gexpStndPerd1?: Date;
        gexpStndPerd2?: Date;
        actPlanReptPerd1?: Date;
        actPlanReptPerd2?: Date;
        entEpnReqPerd1?: Date;
        entEpnReqPerd2?: Date;
        mtrgReqPerd1?: Date;
        mtrgReqPerd2?: Date;
    }>({});

    const { toast } = useToast();

    // 연간접수기간 조회
    const { data: annualData, isLoading } = useGetAnnualApplicationPeriod({
        confYy: selectedYear,
    });

    // 연간접수기간 삽입/수정
    const insertMutation = useInsertAnnualApplicationPeriod();

    // 조회된 데이터로 폼 초기화
    useEffect(() => {
        if (annualData) {
            setFormData({
                expStndPerd1: annualData.expStndPerd1 ? new Date(annualData.expStndPerd1) : undefined,
                expStndPerd2: annualData.expStndPerd2 ? new Date(annualData.expStndPerd2) : undefined,
                gexpStndPerd1: annualData.gexpStndPerd1 ? new Date(annualData.gexpStndPerd1) : undefined,
                gexpStndPerd2: annualData.gexpStndPerd2 ? new Date(annualData.gexpStndPerd2) : undefined,
                actPlanReptPerd1: annualData.actPlanReptPerd1 ? new Date(annualData.actPlanReptPerd1) : undefined,
                actPlanReptPerd2: annualData.actPlanReptPerd2 ? new Date(annualData.actPlanReptPerd2) : undefined,
                entEpnReqPerd1: annualData.entEpnReqPerd1 ? new Date(annualData.entEpnReqPerd1) : undefined,
                entEpnReqPerd2: annualData.entEpnReqPerd2 ? new Date(annualData.entEpnReqPerd2) : undefined,
                mtrgReqPerd1: annualData.mtrgReqPerd1 ? new Date(annualData.mtrgReqPerd1) : undefined,
                mtrgReqPerd2: annualData.mtrgReqPerd2 ? new Date(annualData.mtrgReqPerd2) : undefined,
            });
        }
    }, [annualData]);

    // Date 객체를 "YYYY-MM-DD HH:mm:ss" 형식으로 변환
    const formatDateToAPI = (date?: Date): string | undefined => {
        if (!date) return undefined;
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day} 00:00:00`;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (selectedYear === '선택') {
            toast({
                title: '오류',
                description: '설정년도를 선택해주세요.',
                variant: 'destructive',
            });
            return;
        }

        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (!isConfirmed) {
            return;
        }

        try {
            const result = await insertMutation.mutateAsync({
                confYy: selectedYear,
                expStndPerd1: formatDateToAPI(formData.expStndPerd1),
                expStndPerd2: formatDateToAPI(formData.expStndPerd2),
                gexpStndPerd1: formatDateToAPI(formData.gexpStndPerd1),
                gexpStndPerd2: formatDateToAPI(formData.gexpStndPerd2),
                actPlanReptPerd1: formatDateToAPI(formData.actPlanReptPerd1),
                actPlanReptPerd2: formatDateToAPI(formData.actPlanReptPerd2),
                entEpnReqPerd1: formatDateToAPI(formData.entEpnReqPerd1),
                entEpnReqPerd2: formatDateToAPI(formData.entEpnReqPerd2),
                mtrgReqPerd1: formatDateToAPI(formData.mtrgReqPerd1),
                mtrgReqPerd2: formatDateToAPI(formData.mtrgReqPerd2),
            });

            toast({
                title: '성공',
                description: result.resultMsg,
                variant: 'default',
            });
        } catch (error) {
            console.error('연간접수기간 저장 실패:', error);
        }
    };

    const FormInputCalendarWrapper = ({
        startName,
        endName,
        startValue,
        endValue,
        onStartChange,
        onEndChange,
    }: {
        startName: string;
        endName: string;
        startValue?: Date;
        endValue?: Date;
        onStartChange: (date: Date) => void;
        onEndChange: (date: Date) => void;
    }) => {
        return (
            <div className="flex items-center gap-[10px]">
                <FormInputCalendar name={startName} width="w-[245px]" value={startValue?.toISOString()} onChange={onStartChange} />
                ~
                <FormInputCalendar name={endName} width="w-[245px]" value={endValue?.toISOString()} onChange={onEndChange} />
            </div>
        );
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="설정년도">
                    <Dropdown
                        label={selectedYear}
                        items={STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_APPLICATION_PERIOD.YEAR}
                        currentValue={selectedYear}
                        onChangeValue={(value) => {
                            setSelectedYear(value);
                            // 연도 변경 시 폼 초기화
                            setFormData({});
                        }}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="신규 표준전문가 접수기간">
                    <FormInputCalendarWrapper
                        startName="expStndPerd1"
                        endName="expStndPerd2"
                        startValue={formData.expStndPerd1}
                        endValue={formData.expStndPerd2}
                        onStartChange={(date) => setFormData({ ...formData, expStndPerd1: date })}
                        onEndChange={(date) => setFormData({ ...formData, expStndPerd2: date })}
                    />
                </FormField>
                <FormField label="신규 명장전문가 접수기간">
                    <FormInputCalendarWrapper
                        startName="gexpStndPerd1"
                        endName="gexpStndPerd2"
                        startValue={formData.gexpStndPerd1}
                        endValue={formData.gexpStndPerd2}
                        onStartChange={(date) => setFormData({ ...formData, gexpStndPerd1: date })}
                        onEndChange={(date) => setFormData({ ...formData, gexpStndPerd2: date })}
                    />
                </FormField>
                <FormField label="연간활동 계획서 접수기간">
                    <FormInputCalendarWrapper
                        startName="actPlanReptPerd1"
                        endName="actPlanReptPerd2"
                        startValue={formData.actPlanReptPerd1}
                        endValue={formData.actPlanReptPerd2}
                        onStartChange={(date) => setFormData({ ...formData, actPlanReptPerd1: date })}
                        onEndChange={(date) => setFormData({ ...formData, actPlanReptPerd2: date })}
                    />
                </FormField>
                <FormField label="참가경비 국제회의 기간">
                    <FormInputCalendarWrapper
                        startName="entEpnReqPerd1"
                        endName="entEpnReqPerd2"
                        startValue={formData.entEpnReqPerd1}
                        endValue={formData.entEpnReqPerd2}
                        onStartChange={(date) => setFormData({ ...formData, entEpnReqPerd1: date })}
                        onEndChange={(date) => setFormData({ ...formData, entEpnReqPerd2: date })}
                    />
                </FormField>
                <FormField label="멘토링 신청 접수기간">
                    <FormInputCalendarWrapper
                        startName="mtrgReqPerd1"
                        endName="mtrgReqPerd2"
                        startValue={formData.mtrgReqPerd1}
                        endValue={formData.mtrgReqPerd2}
                        onStartChange={(date) => setFormData({ ...formData, mtrgReqPerd1: date })}
                        onEndChange={(date) => setFormData({ ...formData, mtrgReqPerd2: date })}
                    />
                </FormField>
            </section>
            <section className="flex justify-end">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit" disabled={isLoading || insertMutation.isPending}>
                    {insertMutation.isPending ? '저장 중...' : '저장'}
                </Button>
            </section>
        </form>
    );
};

export default FormSection;
