import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import Textarea from '@/components/ui/new-cms/Textarea';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';
import SearchDropdown from '@/components/new_cms/common/dropdown/SearchDropdown';
import Image from 'next/image';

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
const FORUM_LIST_OPTIONS = ['포럼 목록1', '포럼 목록2', '포럼 목록3'];

const FormSection = ({ children }: Props) => {
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<string>('');
    const [date, setDate] = useState<DateType>({
        startDateHour: '00',
        startDateMinute: '00',
        endDateHour: '00',
        endDateMinute: '00',
    });
    const [sameDayMeetingCheck, setSameDayMeetingCheck] = useState('');
    const [timeUndecidedCheck, setTimeUndecidedCheck] = useState('');
    const [defaultSearchDropdown, setDefaultSearchDropdown] = useState('선택');
    const [forumList, setForumList] = useState<string[]>([]);

    //TODO: 폼 제출 시 드랍다운 상태값 , 체크값을 포함한 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const handleSameDayMeetingCheck = (id: string) => {
        if (id === sameDayMeetingCheck) {
            setEndDate('');
            return setSameDayMeetingCheck('');
        }

        setSameDayMeetingCheck(id);

        setEndDate(startDate?.toISOString() ?? '');
    };

    const handleTimeUndecidedCheck = (id: string) => {
        if (id === timeUndecidedCheck) {
            return setTimeUndecidedCheck('');
        }

        setTimeUndecidedCheck(id);

        date.startDateHour = '00';
        date.startDateMinute = '00';
    };

    const addForumList = () => {
        setForumList([...forumList, defaultSearchDropdown]);
    };

    const deleteForumList = (index: number) => {
        setForumList(forumList.filter((_, i) => i !== index));
    };

    const onChangeForumList = (index: number, value: string) => {
        setForumList((prev) => prev.map((item, i) => (i === index ? value : item)));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="회의명" isRequired>
                <Input name="title" />
            </FormField>

            <FormField label="회의기간" isRequired>
                <div className="flex w-full flex-col gap-3">
                    <FormSubField title="시작일시" hasBorder isRequired>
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
                        <div className="flex gap-6 pl-8">
                            <CheckBox id={'sameDayMeeting'} content="당일 회의" isSelected={sameDayMeetingCheck === 'sameDayMeeting'} onChange={() => handleSameDayMeetingCheck('sameDayMeeting')} />
                            <CheckBox id={'timeUndecided'} content="시간 미정" isSelected={timeUndecidedCheck === 'timeUndecided'} onChange={() => handleTimeUndecidedCheck('timeUndecided')} />
                        </div>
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
                <Input name="place" />
            </FormField>

            <FormField label="내용" isRequired>
                <Textarea name="content" height="h-[210px]" />
            </FormField>

            <FormField label="포럼목록">
                <div className="flex w-full flex-col gap-3">
                    <FormSubField hasBorder>
                        <Image src="/assets/newIcon/activeForum.svg" alt="active_forum" width={16} height={16} />
                        <SearchDropdown
                            label={defaultSearchDropdown}
                            items={FORUM_LIST_OPTIONS}
                            currentValue={defaultSearchDropdown}
                            width="w-[470px]"
                            onChangeValue={(value) => setDefaultSearchDropdown(value)}
                        />
                        <Button width="w-[64px]" variant="deepBlue" fontWeight="bold" onClick={addForumList}>
                            추가
                        </Button>
                    </FormSubField>
                    {forumList.map((forum, index) => (
                        <div key={index} className="flex w-full flex-col gap-3">
                            <FormSubField hasBorder>
                                <Image src="/assets/newIcon/activeForum.svg" alt="active_forum" width={16} height={16} />
                                <SearchDropdown label={forum} items={FORUM_LIST_OPTIONS} currentValue={forum} width="w-[470px]" onChangeValue={(value) => onChangeForumList(index, value)} />
                                <Button width="w-[64px]" variant="allRed" fontWeight="bold" onClick={() => deleteForumList(index)}>
                                    삭제
                                </Button>
                            </FormSubField>
                        </div>
                    ))}
                </div>
            </FormField>

            {children}
        </form>
    );
};

export default FormSection;
