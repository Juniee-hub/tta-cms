'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import CheckBox from '@/components/new_cms/common/CheckBox';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';

interface Props {
    children: React.ReactNode;
    state?: string;
}

const FormSection = ({ children, state }: Props) => {
    const [exhibitionDate, setExhibitionDate] = useState<string>('');
    const isUpdate = state === 'update';

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    const onExhibitionDateChange = (state: string) => {
        if (exhibitionDate === state) {
            return setExhibitionDate('');
        }
        return setExhibitionDate(state);
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목을 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label="전시일">
                <CheckBox id="immediate" content="즉시" onChange={() => onExhibitionDateChange('immediate')} isSelected={exhibitionDate === 'immediate'} type="radio" width="w-[80px]" />
                <CheckBox id="reservation" content="예약" onChange={() => onExhibitionDateChange('reservation')} isSelected={exhibitionDate === 'reservation'} type="radio" width="w-[80px]" />
                <FormInputCalendar name="reservationDate" width="w-[200px]" disabled={exhibitionDate === 'immediate' || exhibitionDate === ''} />
            </FormField>

            <FormField label="첨부파일">
                <FilePicker name="files" multiple />
            </FormField>

            <FormField label="내용">
                <Textarea name="description" placeholder="웹 에디터 영역" className="w-[520px]" />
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
