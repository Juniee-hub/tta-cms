import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Textarea from '@/components/ui/new-cms/Textarea';
import { FFG_MEETING_STATE_DROPDOWN_ITEMS } from '@/lib/data/3gpp/dropdown';

interface Props {
    children: React.ReactNode;
}

type DateType = {
    startDateHour: string;
    startDateMinute: string;
    endDateHour: string;
    endDateMinute: string;
};

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '30'];

const FormSection = ({ children }: Props) => {
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<string>('');
    const [date, setDate] = useState<DateType>({
        startDateHour: '00',
        startDateMinute: '00',
        endDateHour: '00',
        endDateMinute: '00',
    });
    const [meetingState, setMeetingState] = useState<string>('전체');

    //TODO: 폼 제출 시 드랍다운 상태값 , 체크값을 포함한 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="회차수" isRequired>
                <Input name="title" className="w-[520px]" placeholder="회차수를 입력해주세요." />
            </FormField>

            <FormField label="회의상태" isRequired>
                <Dropdown
                    label={labelHandler('선택', meetingState)}
                    items={FFG_MEETING_STATE_DROPDOWN_ITEMS}
                    currentValue={meetingState}
                    width="w-[520px]"
                    onChangeValue={(value) => setMeetingState(value)}
                />
            </FormField>

            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    <FormSubField title="시작일시" hasBorder>
                        <InputCalendar name="startDate" width="w-[340px]" onChange={(value) => setStartDate(value)} />
                        <Dropdown
                            label={date.startDateHour}
                            items={DATE_HOUR_OPTIONS}
                            currentValue={date.startDateHour}
                            width="w-[200px]"
                            onChangeValue={(value) => setDate({ ...date, startDateHour: value })}
                        />
                        시
                        <Dropdown
                            label={date.startDateMinute}
                            items={DATE_MINUTE_OPTIONS}
                            currentValue={date.startDateMinute}
                            width="w-[200px]"
                            onChangeValue={(value) => setDate({ ...date, startDateMinute: value })}
                        />
                        분
                    </FormSubField>
                    <FormSubField title="종료일시">
                        <InputCalendar name="endDate" width="w-[340px]" defaultValue={endDate} />
                        <Dropdown
                            label={date.endDateHour}
                            items={DATE_HOUR_OPTIONS}
                            currentValue={date.endDateHour}
                            width="w-[200px]"
                            onChangeValue={(value) => setDate({ ...date, endDateHour: value })}
                        />
                        시
                        <Dropdown
                            label={date.endDateMinute}
                            items={DATE_MINUTE_OPTIONS}
                            currentValue={date.endDateMinute}
                            width="w-[200px]"
                            onChangeValue={(value) => setDate({ ...date, endDateMinute: value })}
                        />
                        분
                    </FormSubField>
                </div>
            </FormField>

            <FormField label="회의장소" isRequired>
                <Input name="place" className="w-[520px]" placeholder="회의 장소를 입력해주세요." />
            </FormField>

            <FormField label="회의안건" isRequired>
                <Textarea name="content" height="h-[210px]" placeholder="웹 에디터 영역" />
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
