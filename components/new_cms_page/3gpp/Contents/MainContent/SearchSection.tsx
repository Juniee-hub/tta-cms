'use client';

import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import type { FormData } from '.';
import { Controller, useForm } from 'react-hook-form';
import { Select } from 'antd';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import LoadingDialog from '@/components/common/form/Loading';

interface Props {
    // searchState: SearchType;
    // onSearchChange: (key: keyof SearchType, value: string) => void;
    // onStartDateChange: (value: Date) => void;
    // onEndDateChange: (value: Date) => void;
    onSubmit: (data: FormData) => Promise<void>;

    [key: string]: any;
}

const SearchSection = ({ onSubmit, category, contentsType, startDate, endDate, searchValue }: Props) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
        reset,
    } = useForm<FormData>({
        defaultValues: {
            category,
            contentsType,
            startDate: startDate ? new Date(startDate) : null,
            endDate: endDate ? new Date(endDate) : null,
            searchValue,
        },
        mode: 'onChange',
    });

    const { data: categoryApiResponse, isLoading } = useQuery({
        queryKey: ['categoryApiResponse'],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/main-contents/filters`;
            const returnData = await axios.get(apiUrl);

            return returnData.data.data.categoryList;
        },
    });

    const categoryDropdown = categoryApiResponse?.map((item) => ({
        value: item.categorySeq,
        label: item.categoryNm,
    }));

    const contentsTypeDropdown = [
        {
            label: 'File',
            value: 'FILE',
        },
        {
            label: 'Link',
            value: 'LINK',
        },
        {
            label: 'Youtube',
            value: 'YOUTUBE',
        },
    ];

    if (isLoading)
        return (
            <>
                <LoadingDialog isLoading={true} />
            </>
        );

    // Original Code
    // const labelHandler = (label: string, currentValue: string) => {
    //     return `${currentValue !== '전체' ? currentValue : label}`;
    // };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex w-full items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex h-11 items-center gap-[10px]">
                    <h3 className="text-[15px] font-bold">분류</h3>
                    <Controller
                        name={'category'}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                className={'h-[44px] w-[200px]'}
                                placeholder={'선택'}
                                options={!isLoading ? categoryDropdown : []}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // console.log('value: ', value);
                                }}
                            />
                        )}
                    />
                    <h3 className="text-[15px] font-bold">구분</h3>
                    <Controller
                        name={'contentsType'}
                        control={control}
                        render={({ field }) => (
                            <Select
                                {...field}
                                className={'h-[44px] w-[200px]'}
                                placeholder={'선택'}
                                options={contentsTypeDropdown}
                                onChange={(value) => {
                                    field.onChange(value);
                                    // console.log('value: ', value);
                                }}
                            />
                        )}
                    />
                    <h3 className="text-[15px] font-bold">기간</h3>
                    <Controller
                        name={'startDate'}
                        control={control}
                        render={
                            // @ts-ignore
                            ({ field }) => <InputCalendar name="startDate" width="w-[200px]" defaultValue={field.value} onChange={field.onChange} />
                        }
                    />
                    ~
                    <Controller
                        name={'endDate'}
                        control={control}
                        render={
                            // @ts-ignore
                            ({ field }) => <InputCalendar name="endDate" width="w-[200px]" defaultValue={field.value} onChange={field.onChange} />
                        }
                    />
                    <Controller
                        name={'searchValue'}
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
                    {/*    <Dropdown*/}
                    {/*        label={labelHandler('선택', searchState.category)}*/}
                    {/*        items={CONTENT.CATEGORY}*/}
                    {/*        currentValue={searchState.category}*/}
                    {/*        onChangeValue={(value) => onSearchChange('category', value)}*/}
                    {/*        width="w-[200px]"*/}
                    {/*    />*/}
                    {/*    <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />*/}
                    {/*    <h3 className="text-[15px] font-bold">구분</h3>*/}
                    {/*    <Dropdown*/}
                    {/*        label={labelHandler('선택', searchState.distinction)}*/}
                    {/*        items={CONTENT.DISTINCTION}*/}
                    {/*        currentValue={searchState.distinction}*/}
                    {/*        onChangeValue={(value) => onSearchChange('distinction', value)}*/}
                    {/*        width="w-[200px]"*/}
                    {/*    />*/}
                    {/*</div>*/}
                    {/*<div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />*/}
                    {/*<div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">*/}
                    {/*    <h3 className="text-[15px] font-bold">기간</h3>*/}
                    {/*    <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />*/}
                    {/*    ~*/}
                    {/*    <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />*/}
                    {/*    <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />*/}
                    {/*    <input*/}
                    {/*        type="text"*/}
                    {/*        placeholder="검색어를 입력하세요."*/}
                    {/*        className="flex flex-[1_0_0] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"*/}
                    {/*        value={searchState.searchValue}*/}
                    {/*        onChange={(e) => onSearchChange('searchValue', e.target.value)}*/}
                    {/*    />*/}
                    {/*    <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>*/}
                    {/*        검색*/}
                    {/*    </button>*/}
                </div>
            </section>
        </form>
    );
};

export default SearchSection;
