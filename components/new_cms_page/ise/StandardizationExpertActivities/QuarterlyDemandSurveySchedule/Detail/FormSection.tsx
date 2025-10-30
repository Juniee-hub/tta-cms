'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';

type DateType = {
    startDateHour: string;
    startDateMinute: string;
    endDateHour: string;
    endDateMinute: string;
};

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '10', '20', '30', '40', '50'];

const FormSection = () => {
    const [date, setDate] = useState<DateType>({
        startDateHour: '시간',
        startDateMinute: '분',
        endDateHour: '시간',
        endDateMinute: '분',
    });
    const [dropdownState, setDropdownState] = useState('선택');
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요 ( dropdown 값 전달 필요 )
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="수요 조사명" isRequired>
                    <Input name="name" placeholder="수요 조사명 입력란입니다." className="w-[654px]" />
                </FormField>
                <FormField label="수요 조사 기간">
                    <div className="flex w-full flex-col gap-3">
                        <FormSubField>
                            <InputCalendar name="startDate" width="w-[210px]" />
                            <Dropdown
                                label={date.startDateHour}
                                items={DATE_HOUR_OPTIONS}
                                currentValue={date.startDateHour}
                                width="w-[210px]"
                                onChangeValue={(value) => setDate({ ...date, startDateHour: value })}
                            />
                            <Dropdown
                                label={date.startDateMinute}
                                items={DATE_MINUTE_OPTIONS}
                                currentValue={date.startDateMinute}
                                width="w-[210px]"
                                onChangeValue={(value) => setDate({ ...date, startDateMinute: value })}
                            />
                            ~
                        </FormSubField>
                        <FormSubField>
                            <InputCalendar name="endDate" width="w-[210px]" />
                            <Dropdown
                                label={date.endDateHour}
                                items={DATE_HOUR_OPTIONS}
                                currentValue={date.endDateHour}
                                width="w-[210px]"
                                onChangeValue={(value) => setDate({ ...date, endDateHour: value })}
                            />
                            <Dropdown
                                label={date.endDateMinute}
                                items={DATE_MINUTE_OPTIONS}
                                currentValue={date.endDateMinute}
                                width="w-[210px]"
                                onChangeValue={(value) => setDate({ ...date, endDateMinute: value })}
                            />
                        </FormSubField>
                    </div>
                </FormField>
                <FormField label="처리상태">
                    <Dropdown
                        label={dropdownState}
                        items={STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE.STATE}
                        currentValue={dropdownState}
                        width="w-[654px]"
                        onChangeValue={(value) => setDropdownState(value)}
                    />
                </FormField>
            </section>
        </form>
    );
};

export default FormSection;
