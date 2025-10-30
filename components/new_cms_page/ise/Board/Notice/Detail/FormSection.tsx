'use client';

import { useState } from 'react';
import FormField from '@/components/new_cms/common/form/FormField';
import Input from '@/components/ui/new-cms/Input';
import CheckBox from '@/components/new_cms/common/CheckBox';
import RadioBox from '@/components/new_cms/common/RadioBox';
import Textarea from '@/components/ui/new-cms/Textarea';
import FilePicker from '@/components/new_cms/common/FilePicker';
import FromSubField from '@/components/new_cms/common/form/FormSubField';

const IS_VISIBLE = ['노출', '미노출'];

const FormSection = () => {
    const [checkboxItems, setCheckboxItems] = useState({
        isSecret: false,
        isNotice: false,
    });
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
                <FormField label="제목" isRequired>
                    <Input name="title" placeholder="제목 입력란입니다." className="w-[520px]" />
                </FormField>
                <FormField label="노출 여부" isRequired>
                    <RadioBox name="isVisible" datas={IS_VISIBLE} checkedValue={radioItem.isVisible} onChange={(e) => setRadioItem({ ...radioItem, isVisible: e.target.value })} />
                </FormField>
                <FormField label="공지사항">
                    <CheckBox id="isNotice" content="공지사항" isSelected={checkboxItems.isNotice} onChange={() => setCheckboxItems({ ...checkboxItems, isNotice: !checkboxItems.isNotice })} />
                </FormField>
                <FormField label="비밀 게시글">
                    <div className="flex w-full flex-col gap-2">
                        <FromSubField hasBorder={checkboxItems.isSecret}>
                            <CheckBox
                                id="isSecret"
                                content="비밀 게시글"
                                isSelected={checkboxItems.isSecret}
                                onChange={() => setCheckboxItems({ ...checkboxItems, isSecret: !checkboxItems.isSecret })}
                            />
                        </FromSubField>
                        {checkboxItems.isSecret && (
                            <FromSubField>
                                <div className="flex h-full flex-col gap-2">
                                    <div className="flex w-full items-center gap-3">
                                        <p>비밀번호</p>
                                        <Input name="secretPassword" placeholder="비밀번호 입력란입니다." className="w-[470px]" />
                                    </div>
                                    <p className="text-[15px] font-normal text-[#6D7882]">* 비밀 게시글 비밀번호를 변경 시 입력해주세요. (공란 시 기존 비밀번호가 유지 됩니다.)</p>
                                </div>
                            </FromSubField>
                        )}
                    </div>
                </FormField>
                <FormField label="내용">
                    <Textarea name="content" placeholder="내용 입력란입니다." />
                </FormField>
                <FormField label="첨부파일">
                    <FilePicker name="files" multiple description="첨부파일 총 5개 까지 가능합니다. 파일당 10MB 제한" />
                </FormField>
            </section>
        </form>
    );
};

export default FormSection;
