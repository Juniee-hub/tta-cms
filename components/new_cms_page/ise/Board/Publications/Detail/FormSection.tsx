'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';

const IS_VISIBLE = ['노출', '미노출'];
const mockData = {
    registerDate: 'YYYY-MM-DD HH:MM:SS',
    writer: '작성자명',
};

const FormSection = ({ state }: { state: string }) => {
    const isCreate = state === 'create';
    const [radioItem, setRadioItem] = useState({
        isVisible: '',
    });
    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요 ( dropdown 값 전달 필요 )
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-col gap-5 text-[15px]" onSubmit={handleSubmit}>
            <section className="flex w-full flex-wrap border-t border-[#052561]">
                <FormField label="제목">
                    <Input name="title" placeholder="제목 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="노출 여부" isRequired>
                    <RadioBox name="isVisible" datas={IS_VISIBLE} checkedValue={radioItem.isVisible} onChange={(e) => setRadioItem({ ...radioItem, isVisible: e.target.value })} />
                </FormField>
                <FormField label="내용">
                    <Textarea name="content" placeholder="내용 입력란입니다." />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker name="files" multiple />
                </FormField>
                {!isCreate && (
                    <>
                        <FormField label="등록일">{mockData.registerDate}</FormField>
                        <FormField label="작성자">{mockData.writer}</FormField>
                    </>
                )}
            </section>
        </form>
    );
};

export default FormSection;
