'use client';

import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { TERM } from '@/lib/data/tdc/dropdown';
import { useQuery } from '@tanstack/react-query';
import { Checkbox, Select } from 'antd';
import { useEffect, useMemo } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

type FormValues = {
    mainCategory: string;
    subCategory: string;
    count: string;
    note: string; // 비고
    isNewNotice: boolean; // 신규공지
    committee: string; // 위원
    searchValue: string;
    imageOption: string;
    sourceContent: string;
    termContent: string;
};

const DetailSearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    /** 서버 드롭다운 데이터 */
    const { data: bigCategory } = useQuery({
        queryKey: ['termStatus', 'bigCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/bigCategory`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ code, codeName }) => ({ value: code, label: codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const { data: member } = useQuery({
        queryKey: ['termStatus', 'member'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/member`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ code, codeName }) => ({ value: code, label: codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const { data: smallCategory } = useQuery({
        queryKey: ['termStatus', 'smallCategory'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/smallCategory`);
            return data.result.items as Array<{ code: string; codeName: string }>;
        },
        select: (items) => items.map(({ code, codeName }) => ({ value: code, label: codeName })),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    /** RHF */
    const { register, control, handleSubmit, reset, setValue, watch } = useForm<FormValues>({
        defaultValues: {
            mainCategory: searchState.mainCategory ?? '전체',
            subCategory: searchState.subCategory ?? '선택',
            count: searchState.count ?? TERM.LIST_COUNT?.[0] ?? '10',
            note: (searchState as any)?.note ?? '',
            isNewNotice: (searchState as any)?.isNewNotice ?? false,
            committee: searchState.committee ?? '전체',
            searchValue: (searchState as any)?.searchValue ?? '',
            imageOption: searchState.imageOption ?? '전체',
            sourceContent: (searchState as any)?.sourceContent ?? '',
            termContent: (searchState as any)?.termContent ?? '',
        },
    });

    // 상위 searchState 변경 시 폼도 동기화
    useEffect(() => {
        reset({
            mainCategory: searchState.mainCategory ?? '전체',
            subCategory: searchState.subCategory ?? '선택',
            count: searchState.count ?? TERM.LIST_COUNT?.[0] ?? '10',
            note: (searchState as any)?.note ?? '',
            isNewNotice: (searchState as any)?.isNewNotice ?? false,
            committee: searchState.committee ?? '전체',
            searchValue: (searchState as any)?.searchValue ?? '',
            imageOption: searchState.imageOption ?? '전체',
            sourceContent: (searchState as any)?.sourceContent ?? '',
            termContent: (searchState as any)?.termContent ?? '',
        });
    }, [searchState, reset]);

    /** 옵션 유틸 */
    const toOptions = (arr: string[]) => arr.map((v) => ({ label: v, value: v }));

    const mainCategoryOptions = useMemo(() => {
        // 서버 응답이 있으면 사용, 없으면 TERM.MAIN_CATEGORY(첫 항목 '전체' 제외하고 기존 UI와 동일하게 slice(1))
        return bigCategory?.length ? bigCategory : toOptions(TERM.MAIN_CATEGORY.slice(1));
    }, [bigCategory]);

    const committeeOptions = useMemo(() => {
        return member?.length ? member : toOptions(TERM.COMMITTEE);
    }, [member]);

    const subCategoryOptions = useMemo(() => {
        const selectedMain = (watch('mainCategory') ?? '전체').replace(/\s/g, '');
        // 서버 응답이 있으면 우선 사용 (구조에 따라 부모-자식 매핑이 필요하다면 여기서 필터링 추가)
        if (smallCategory?.length) return smallCategory;
        // 기존 로직(TERM 맵) 폴백
        const fallback = TERM.SUB_CATEGORY?.[selectedMain];
        return fallback ? toOptions(fallback) : [{ label: '선택', value: '선택' }];
    }, [smallCategory, watch]);

    const listCountOptions = useMemo(() => {
        // 숫자/문자 혼재 가능성 폴백 처리
        return (TERM.LIST_COUNT ?? []).map((v) => {
            const value = typeof v === 'number' ? String(v) : v;
            return { label: value, value };
        });
    }, []);

    const imageOptionOptions = useMemo(() => toOptions(TERM.IMAGE_OPTION ?? []), []);

    /** 라벨 & 구분선 */
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue && currentValue !== '전체' ? currentValue : label}`;
    };

    const Label = ({ title }: { title: string }) => <h3 className="h-11 w-[60px] content-center">{title}</h3>;

    const ColumnDivider = () => <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;

    const RowDivider = () => <div className="w-full border-t bg-[#CDD1D0]" />;

    /** 제출 */
    const onFormSubmit = handleSubmit(() => onSubmit());

    return (
        <form onSubmit={onFormSubmit}>
            <section className="mb-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                {/* 1행 */}
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="대분류" />
                    <Controller
                        control={control}
                        name="mainCategory"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                allowClear={true}
                                options={mainCategoryOptions}
                                value={field.value}
                                placeholder={labelHandler('선택', field.value)}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('mainCategory', val);
                                    // 대분류 바뀌면 소분류 초기화
                                    setValue('subCategory', '선택');
                                    onSearchChange('subCategory', '선택');
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <Label title="소분류" />
                    <Controller
                        control={control}
                        name="subCategory"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                allowClear={true}
                                options={subCategoryOptions}
                                value={field.value}
                                placeholder={labelHandler('선택', field.value)}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('subCategory', val);
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <Label title="목록수" />
                    <Controller
                        control={control}
                        name="count"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                allowClear={true}
                                options={listCountOptions}
                                value={field.value}
                                placeholder={labelHandler('선택', field.value)}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('count', val);
                                }}
                            />
                        )}
                    />
                </div>

                <RowDivider />

                {/* 2행 */}
                <div className="flex flex-[1_0_0] items-center">
                    <Label title="비고" />
                    <Input
                        {...register('note')}
                        name="note"
                        className="w-[400px]"
                        placeholder="비고 내용을 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('note', e.target.value);
                            onSearchChange('note' as keyof SearchType, e.target.value);
                        }}
                    />

                    <ColumnDivider />

                    <Label title="신규공지" />
                    <Controller
                        control={control}
                        name="isNewNotice"
                        render={({ field }) => (
                            <Checkbox
                                checked={!!field.value}
                                onChange={(e) => {
                                    field.onChange(e.target.checked);
                                    onSearchChange('isNewNotice' as keyof SearchType, e.target.checked as any);
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <Label title="위원" />
                    <Controller
                        control={control}
                        name="committee"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                allowClear={true}
                                options={committeeOptions}
                                value={field.value}
                                placeholder={labelHandler('선택', field.value)}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('committee', val);
                                }}
                            />
                        )}
                    />

                    <Input
                        {...register('searchValue')}
                        name="searchValue"
                        className="ml-2 w-[400px]"
                        placeholder="검색어를 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('searchValue', e.target.value);
                            onSearchChange('searchValue' as keyof SearchType, e.target.value);
                        }}
                    />
                </div>

                <RowDivider />

                {/* 3행 */}
                <div className="flex flex-[1_0_0] items-center gap-3">
                    {/*<Label title="이미지" />*/}
                    {/*<Controller*/}
                    {/*    control={control}*/}
                    {/*    name="imageOption"*/}
                    {/*    render={({ field }) => (*/}
                    {/*        <Select*/}
                    {/*            className="h-[44px] w-[258px]"*/}
                    {/*            allowClear={true}*/}
                    {/*            options={imageOptionOptions}*/}
                    {/*            value={field.value}*/}
                    {/*            placeholder={labelHandler('선택', field.value)}*/}
                    {/*            onChange={(val) => {*/}
                    {/*                field.onChange(val);*/}
                    {/*                onSearchChange('imageOption', val);*/}
                    {/*            }}*/}
                    {/*        />*/}
                    {/*    )}*/}
                    {/*/>*/}

                    {/*<ColumnDivider />*/}

                    <Label title="출처" />
                    <Input
                        {...register('sourceContent')}
                        name="sourceContent"
                        className="w-[400px]"
                        placeholder="출처 내용을 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('sourceContent', e.target.value);
                            onSearchChange('sourceContent' as keyof SearchType, e.target.value);
                        }}
                    />

                    <ColumnDivider />

                    <Label title="용어심의" />
                    <Input
                        {...register('termContent')}
                        name="termContent"
                        className="w-[400px]"
                        placeholder="용어심의 내용을 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('termContent', e.target.value);
                            onSearchChange('termContent' as keyof SearchType, e.target.value);
                        }}
                    />

                    <Button width="w-[86px]" variant="navy" fontWeight="bold" type="submit">
                        검색
                    </Button>
                </div>
            </section>
        </form>
    );
};

export default DetailSearchSection;
