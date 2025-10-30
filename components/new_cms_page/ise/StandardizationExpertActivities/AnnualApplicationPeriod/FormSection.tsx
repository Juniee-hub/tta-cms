'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';

const FormSection = () => {
    const [YearDropdown, setYearDropdown] = useState<string>('선택');

    //TODO: 폼 제출 시 등록 api 호출 필요 ( dropdown 값 전달 필요 )
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        const isConfirmed = onSave();
        if (!isConfirmed) {
            e.preventDefault();
            return;
        }

        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const onSave = () => {
        const confirm = window.confirm('저장 하시겠습니까?');
        if (confirm) {
            return true;
        }

        return false;
    };

    const FormInputCalendarWrapper = ({ startName, endName }: { startName: string; endName: string }) => {
        return (
            <div className="flex items-center gap-[10px]">
                <FormInputCalendar name={startName} width="w-[245px]" />
                ~
                <FormInputCalendar name={endName} width="w-[245px]" />
            </div>
        );
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="설정년도">
                    <Dropdown
                        label={YearDropdown}
                        items={STANDARDIZATION_EXPERT_ACTIVITIES.ANNUAL_APPLICATION_PERIOD.YEAR}
                        currentValue={YearDropdown}
                        onChangeValue={(value) => setYearDropdown(value)}
                        width="w-[520px]"
                    />
                </FormField>
                <FormField label="신규 표준전문가 접수기간">
                    <FormInputCalendarWrapper startName="conferenceStartDate" endName="conferenceEndDate" />
                </FormField>
                <FormField label="신규 명칭전문가 접수기간">
                    <FormInputCalendarWrapper startName="newNameStandardExpertStartDate" endName="newNameStandardExpertEndDate" />
                </FormField>
                <FormField label="연간활동 계획서 접수기간">
                    <FormInputCalendarWrapper startName="annualActivityPlanStartDate" endName="annualActivityPlanEndDate" />
                </FormField>
                <FormField label="참가경비 국제회의 기간">
                    <FormInputCalendarWrapper startName="participationExpenseInternationalConferenceStartDate" endName="participationExpenseInternationalConferenceEndDate" />
                </FormField>
                <FormField label="멘토링 신청 접수기간">
                    <FormInputCalendarWrapper startName="mentoringApplicationStartDate" endName="mentoringApplicationEndDate" />
                </FormField>
            </section>
            <section className="flex justify-end">
                <Button width="w-[120px]" fontWeight="bold" variant="navy" type="submit">
                    저장
                </Button>
            </section>
        </form>
    );
};

export default FormSection;
