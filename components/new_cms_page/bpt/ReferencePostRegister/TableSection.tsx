'use client';

import { useState } from 'react';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { RadioInput } from '@/components/new_cms/common/input/RadioInput';
import TextInput from '@/components/new_cms/common/input/TextInput';
import DatePicker from '@/components/new_cms/common/datepicker/DatePicker';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';
import MultiFileInput from '@/components/new_cms/common/input/MultipleFileInput';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['회원사 동향', '파일', `공지사항`, `FAQ`];

const TableSection = () => {
    const [selectedValue, setSelectedValue] = useState<string>('display');
    const [title, setTitle] = useState(``);
    const [writer, setWriter] = useState(``);
    const [cate, setCate] = useState('');

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue === '' ? label : currentValue}`;
    };
    const onSelectChange = (value: string) => {
        setSelectedValue(value);
        console.log('Selected value:', value);
    };

    return (
        <section className="mt-6 flex flex-col self-stretch border-t border-[#1e2124] ">
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">종류</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <Dropdown
                        label={labelHandler('선택', cate)}
                        items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                        currentValue={cate}
                        onChangeValue={(value) => {
                            setCate(value);
                        }}
                    />
                </div>
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">전시 여부</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <RadioInput
                        options={[
                            { value: 'display', label: '전시' },
                            { value: 'hide', label: '미전시' },
                        ]}
                        defaultValue="display"
                        name="displayOption"
                        onChange={onSelectChange}
                    />
                </div>
            </div>
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">제목</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <TextInput />
                </div>
            </div>
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">작성자</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <TextInput placeholder="txt" disabled={true} />
                </div>
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">등록일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <DatePicker width={`w-[560px]`} disabled={true} />
                </div>
            </div>
            <div className="flex h-[220px] border-b border-[#cdd1d0]">
                <div className="flex h-full w-[210px] min-w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">내용</p>
                </div>
                <div className="flex w-full grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5 ">
                    <DextEditor />
                </div>
            </div>
            <div className="flex border-b border-[#cdd1d0]">
                <div className="flex h-16 w-[210px] items-center border-solid border-[#cdd1d0] bg-[#f4f5f6] pl-6">
                    <p className="text-[15px] font-semibold leading-[10%] text-[#131416]">첨부파일</p>
                </div>
                <div className="flex w-[580px] grow items-center gap-2.5 border-solid border-[#cdd1d0] bg-white p-2.5">
                    <MultiFileInput />
                </div>
            </div>
        </section>
    );
};

export default TableSection;
