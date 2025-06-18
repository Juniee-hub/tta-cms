'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import FormSubField from '@/components/new_cms/common/form/FormSubField';
import { NEWS_NOTICE } from '@/lib/data/3gpp/dropdown';
import Textarea from '@/components/ui/new-cms/Textarea';
import CheckBox from '@/components/new_cms/common/CheckBox';

interface Props {
    children: React.ReactNode;
    state?: string;
    defaultClassification?: string | null;
}

type DateType = {
    startDateHour: string;
    startDateMinute: string;
    endDateHour: string;
    endDateMinute: string;
};

const CLASSIFICATION = {
    title: '미팅구분',
    data: ['Face to Face', 'Online'],
};

const DATE_HOUR_OPTIONS = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0'));
const DATE_MINUTE_OPTIONS = ['00', '30'];

const FormSection = ({ children, state, defaultClassification }: Props) => {
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [date, setDate] = useState<DateType>({
        startDateHour: '00',
        startDateMinute: '00',
        endDateHour: '00',
        endDateMinute: '00',
    });
    const [classification, setClassification] = useState(defaultClassification || '');
    const [dropdownItems, setDropdownItems] = useState({
        state: '전체',
        workingGroup: '전체',
    });
    const [isHost, setIsHost] = useState<boolean | null>(null);
    const isUpdate = state === 'update';

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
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
            <FormField label="상태" isRequired>
                <Dropdown
                    label={labelHandler('선택', dropdownItems.state)}
                    items={NEWS_NOTICE.STATE}
                    currentValue={dropdownItems.state}
                    width="w-[520px]"
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, state: value })}
                />
            </FormField>

            <FormField label="워킹그룹" isRequired>
                <Dropdown
                    label={labelHandler('선택', dropdownItems.workingGroup)}
                    items={NEWS_NOTICE.WORKING}
                    currentValue={dropdownItems.workingGroup}
                    width="w-[520px]"
                    onChangeValue={(value) => setDropdownItems({ ...dropdownItems, workingGroup: value })}
                />
                <CheckBox id="isHost" content="TTA 주최" onChange={(id) => setIsHost(id === 'isHost')} className="ml-6" />
            </FormField>

            <FormField label="일정명" isRequired>
                <Input name="title" placeholder="일정명을 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label={CLASSIFICATION.title} isRequired>
                <RadioBox datas={CLASSIFICATION.data} name="classification" onChange={(e) => setClassification(e.target.value)} checkedValue={classification} />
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
                        <InputCalendar name="endDate" width="w-[340px]" onChange={(value) => setEndDate(value)} />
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

            <FormField label="회의장소">
                <Input name="place" placeholder="회의장소를 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label="3GPP Meeting URL">
                <Input name="url" placeholder="URL을 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label="회의 내용/설명">
                <Textarea name="content" placeholder="웹 에디터 영역" className="w-[520px]" />
            </FormField>

            {isUpdate && (
                <>
                    <FormField label="등록일">
                        <Input name="registerDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
                    </FormField>

                    <FormField label="수정일">
                        <Input name="updatedDate" placeholder="YYYY-MM-DD HH:MM:SS" disabled />
                    </FormField>
                </>
            )}
            {children}
        </form>
    );
};

export default FormSection;
