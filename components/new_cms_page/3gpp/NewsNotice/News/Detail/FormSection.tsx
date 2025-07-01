'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Input from '@/components/ui/new-cms/Input';
import CheckBox from '@/components/new_cms/common/CheckBox';
import FormImgFile from '@/components/new_cms/common/form/FormImgFile';
import FormFile from '@/components/new_cms/common/form/FormFile';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Textarea from '@/components/ui/new-cms/Textarea';

interface Props {
    children: React.ReactNode;
    state?: string;
    visible?: string | null;
}

const RADIO_ITEMS = {
    VISIBLE: {
        title: '노출 여부',
        data: ['노출', '미노출'],
    },
    TARGET: {
        title: '타겟',
        data: ['새창', '현재창'],
    },
};
const FormSection = ({ children, state, visible }: Props) => {
    const [radioItems, setRadioItems] = useState({
        visible: visible || '',
        target: '',
    });
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const isUpdate = state === 'update';

    //TODO: 폼 제출 시 등록, 수정 등 api 호출 필요
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log('FormData:', Object.fromEntries(formData));
    };

    return (
        <form className="mt-5 flex flex-wrap border-t border-[#052561] text-[15px]" onSubmit={handleSubmit}>
            <FormField label="제목" isRequired>
                <Input name="title" placeholder="제목 입력란입니다." className="w-[520px]" />
            </FormField>

            <FormField label="저자/출판사" isRequired>
                <Input name="author" placeholder="저자/출판사를 입력해주세요." className="w-[520px]" />
            </FormField>

            <FormField label="출판일">
                <FormInputCalendar name="publishDate" width="w-[520px]" />
            </FormField>

            <FormField label={RADIO_ITEMS.VISIBLE.title} isRequired>
                <RadioBox datas={RADIO_ITEMS.VISIBLE.data} name="visible" onChange={(e) => setRadioItems({ ...radioItems, visible: e.target.value })} checkedValue={radioItems.visible} />
            </FormField>

            <FormField label="구분">
                <div className="flex w-full flex-col gap-[10px] pl-[10px] *:flex *:items-center *:gap-[60px]">
                    <div>
                        <CheckBox id="file" content="File" onChange={() => setSelectedId('file')} isSelected={selectedId === 'file'} type="radio" width="w-[80px]" />
                        <FormFile name="file" hasDiscription={false} />
                    </div>
                    <div>
                        <CheckBox id="link" content="Link" onChange={() => setSelectedId('link')} isSelected={selectedId === 'link'} type="radio" width="w-[90px]" />
                        <Input name="link" placeholder="예시) http://www.3gpp.org" />
                    </div>
                    <div>
                        <RadioBox
                            datas={RADIO_ITEMS.TARGET.data}
                            name="target"
                            onChange={(e) => setRadioItems({ ...radioItems, target: e.target.value })}
                            checkedValue={radioItems.target}
                            className="pl-0"
                        />
                    </div>
                </div>
            </FormField>

            <FormField label="이미지">
                <div className="pl-[10px]">
                    <FormImgFile name="image" description="권장 사이즈 450x300 (jpg, jpeg, png, gif 10MB 이하)" isDownload={isUpdate} />
                </div>
            </FormField>

            <FormField label="설명">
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
