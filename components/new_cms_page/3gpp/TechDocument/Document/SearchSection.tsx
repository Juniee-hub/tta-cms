'use client';

import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Input from '@/components/ui/new-cms/Input';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
import { Select } from 'antd';
import { Controller, useForm } from 'react-hook-form';
import type { FormData } from '.';

const RowLineBar = () => (
    <div className="flex flex-[1_0_0] bg-[#ECF2FE]">
        <div className="mx-5 w-full border-t border-[#CDD1D0]" />
    </div>
);

type Props = {
    onSubmit: (data: FormData) => Promise<void>;
    [key: string]: any;
};

const SearchSection = ({ onSubmit, typeSeq, groupSeq, fileType, docNum, specNum, version, startDate, endDate, keyword }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            typeSeq,
            groupSeq,
            fileType,
            docNum,
            specNum,
            version,
            startDate,
            endDate,
            keyword,
        },
        mode: 'onChange',
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-5 bg-[#ECF2FE] p-[16px_20px] text-[15px] font-bold">
                <h3 className="h-11 content-center">기술문헌 종류</h3>
                <Controller
                    name="typeSeq"
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            options={TECH_DOCUMENT.CATEGORY}
                            className={"h-10 w-[300px]"}
                            placeholder={"선택"}
                        />
                    )}
                />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>워킹 그룹</h3>
                <Controller
                    name="groupSeq"
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            options={TECH_DOCUMENT.WORKING}
                            className={"h-10 w-[300px]"}
                            placeholder={"선택"}
                        />
                    )}
                />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>파일 형태</h3>
                <Controller
                    name="fileType"
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            options={TECH_DOCUMENT.CLASSIFICATION}
                            className={"h-10 w-[300px]"}
                            placeholder={"선택"}
                        />
                    )}
                />
            </section>
            <RowLineBar />

            <section className="flex flex-[1_0_0] items-center gap-5 bg-[#ECF2FE] p-[16px_20px] text-[15px] font-bold ">
                <h3>문헌 번호</h3>
                <Controller name="docNum" control={control} render={({ field }) => <Input {...field} className="w-[300px]" />} />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>기술 문헌 번호</h3>
                <Controller name="specNum" control={control} render={({ field }) => <Input {...field} className="w-[300px]" />} />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>버전명</h3>
                <Controller name="version" control={control} render={({ field }) => <Input {...field} className="w-[300px]" />} />
            </section>
            <RowLineBar />

            <section className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex items-center gap-[10px]">
                    <h3 className="mr-[10px] w-14 text-[15px] font-bold">등록일</h3>
                    <Controller
                        name="startDate"
                        control={control}
                        render={
                            ({ field }) => <InputCalendar name="startDate" width="w-[300px]" value={field.value || ''} onChange={field.onChange} />
                        }
                    />
                    ~
                    <Controller
                        name="endDate"
                        control={control}
                        render={
                            ({ field }) => <InputCalendar name="endDate" width="w-[300px]" defaultValue={field.value || ''} onChange={field.onChange} />
                        }
                    />
                </div>

                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex h-11 items-center justify-center gap-[10px]">
                    <div className="flex h-11 w-[465px] items-center gap-[10px]">
                        <Controller
                            name="keyword"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="text"
                                    placeholder="검색어를 입력하세요."
                                    className="flex w-[345px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                                    {...field}
                                />
                            )}
                        />
                        <button type="submit" className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                            검색
                        </button>
                    </div>
                </div>
            </section>
        </form>
    );
};

export default SearchSection;
