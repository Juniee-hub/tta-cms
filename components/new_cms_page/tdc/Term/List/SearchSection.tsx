'use client';

// import CheckBox from '@/components/new_cms/common/CheckBox';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import axios from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';
import { Checkbox, Select } from 'antd';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { SearchType } from '.';

interface Props {
    /** 상위에서 내려주는 현재 검색 상태(초기값으로 사용) */
    searchState: SearchType;
    /** 각 필드가 바뀔 때 상위 상태 동기화 (유지) */
    onSearchChange: (key: keyof SearchType, value: any) => void;
    /** 검색 버튼 클릭 시 호출 (기존 시그니처 유지) */
    onSubmit: () => void;
    /** 시작/종료일 변경 시 상위 알림 (유지) */
    onStartDateChange: (value: Date | null) => void;
    onEndDateChange: (value: Date | null) => void;
}

type FormValues = {
    title: string;
    match: string;
    startDate: Date | null;
    endDate: Date | null;
    content: string;
    termNumberFront: string;
    termNumberBack: string;
    history: boolean;
    sort: string;
    state: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const { register, control, handleSubmit, setValue, watch, reset } = useForm<FormValues>({
        defaultValues: {
            title: searchState.title ?? '',
            match: searchState.match ?? '전체',
            startDate: (searchState as any)?.startDate ?? null,
            endDate: (searchState as any)?.endDate ?? null,
            content: searchState.content ?? '',
            termNumberFront: (searchState as any)?.termNumberFront ?? '',
            termNumberBack: (searchState as any)?.termNumberBack ?? '',
            history: (searchState as any)?.history ?? false,
            sort: searchState.sort ?? '전체',
            state: searchState.state ?? '전체',
        },
    });

    // 상위에서 searchState가 변경될 경우 폼도 동기화
    useEffect(() => {
        reset({
            title: searchState.title ?? '',
            match: searchState.match ?? '전체',
            startDate: (searchState as any)?.startDate ?? null,
            endDate: (searchState as any)?.endDate ?? null,
            content: searchState.content ?? '',
            termNumberFront: (searchState as any)?.termNumberFront ?? '',
            termNumberBack: (searchState as any)?.termNumberBack ?? '',
            history: (searchState as any)?.history ?? false,
            sort: searchState.sort ?? '전체',
            state: searchState.state ?? '전체',
        });
    }, [searchState, reset]);

    const { data: wordStatus, isLoading: wordStatusIsLoading } = useQuery({
        queryKey: ['termStatus', 'word'],
        queryFn: async () => {
            const { data } = await axios.get(`${process.env.NEXT_PUBLIC_TDC_API_URL}/termList/dropdown/wordStatus`);
            return data.result.items;
        },
        select: (data) => {
            return data.map((item: any) => {
                return {
                    value: item.code,
                    label: item.codeName,
                };
            });
        },
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: false,
    });

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[60px] content-center">{title}</h3>;
    };

    const ColumnDivider = () => {
        return <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;
    };

    const RowDivider = () => {
        return <div className="w-full border-t bg-[#CDD1D0]" />;
    };

    const onFormSubmit = handleSubmit((data, event) => {
        // 상위 시그니처 유지 (값 전달 없이 호출)
        onSubmit();
    });

    if (wordStatusIsLoading) return <></>;

    return (
        <form onSubmit={onFormSubmit}>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                {/* 1행 */}
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="표제어" />
                    <Input
                        {...register('title')}
                        name="title"
                        className="w-[400px]"
                        placeholder="표제어를 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('title', e.target.value);
                            onSearchChange('title' as keyof SearchType, e.target.value);
                        }}
                    />

                    {/* Antd Select로 교체: match */}
                    <Controller
                        control={control}
                        name="match"
                        render={({ field }) => (
                            <Select
                                className="ml-2 h-[44px] w-[258px]"
                                placeholder={labelHandler('선택', watch('match'))}
                                options={[
                                    { label: '완전 일치', value: 'EXACT' },
                                    { label: '부분 일치', value: 'PARTIAL' },
                                    { label: '시작 일치', value: 'START' },
                                    { label: '중간 일치', value: 'MIDDLE' },
                                    { label: '끝 일치', value: 'END' },
                                ]}
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('match', val);
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <div className="flex items-center gap-[10px]">
                        <Label title="등록일" />
                        {/* 시작일 */}
                        <Controller
                            control={control}
                            name="startDate"
                            render={({ field }) => (
                                <InputCalendar
                                    name="startDate"
                                    width="w-[200px]"
                                    onChange={(value: Date | null) => {
                                        field.onChange(value);
                                        onStartDateChange(value);
                                        onSearchChange('startDate' as keyof SearchType, value as any);
                                    }}
                                />
                            )}
                        />
                        ~{/* 종료일 */}
                        <Controller
                            control={control}
                            name="endDate"
                            render={({ field }) => (
                                <InputCalendar
                                    name="endDate"
                                    width="w-[200px]"
                                    onChange={(value: Date | null) => {
                                        field.onChange(value);
                                        onEndDateChange(value);
                                        onSearchChange('endDate' as keyof SearchType, value as any);
                                    }}
                                />
                            )}
                        />
                    </div>
                </div>

                <RowDivider />

                {/* 2행 */}
                <div className="flex flex-[1_0_0] items-center">
                    <Label title="내용" />
                    <Input
                        {...register('content')}
                        name="content"
                        className="w-[400px]"
                        placeholder="내용을 입력하세요."
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('content', e.target.value);
                            onSearchChange('content' as keyof SearchType, e.target.value);
                        }}
                    />
                    <ColumnDivider />
                    <Label title="용어번호" />
                    <Input
                        {...register('termNumberFront')}
                        name="termNumberFront"
                        className="w-[200px]"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('termNumberFront', e.target.value);
                            onSearchChange('termNumberFront' as keyof SearchType, e.target.value);
                        }}
                    />
                    ~
                    <Input
                        {...register('termNumberBack')}
                        name="termNumberBack"
                        className="w-[200px]"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setValue('termNumberBack', e.target.value);
                            onSearchChange('termNumberBack' as keyof SearchType, e.target.value);
                        }}
                    />
                </div>

                <RowDivider />

                {/* 3행 */}
                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Label title="이력조회" />
                    <Controller
                        control={control}
                        name="history"
                        render={({ field }) => (
                            <Checkbox
                                checked={!!field.value}
                                onChange={(e) => {
                                    field.onChange(e.target.checked);
                                    onSearchChange('history' as keyof SearchType, e.target.checked as any);
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <Label title="색인" />
                    <Controller
                        control={control}
                        name="sort"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                placeholder={labelHandler('선택', watch('sort'))}
                                options={[
                                    { label: '용어번호 역순', value: 'WORD_SEQ_DESC' },
                                    { label: '용어번호 정순', value: 'WORD_SEQ_ASC' },
                                    { label: '가나다순', value: 'KOR_SUBJECT_ASC' },
                                    { label: '알파벳순', value: 'ENG_SUBJECT_ASC' },
                                ]}
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('sort', val);
                                }}
                            />
                        )}
                    />

                    <ColumnDivider />

                    <Label title="상태" />
                    <Controller
                        control={control}
                        name="state"
                        render={({ field }) => (
                            <Select
                                className="h-[44px] w-[258px]"
                                placeholder={labelHandler('전체', watch('state'))}
                                allowClear={true}
                                options={wordStatus}
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    onSearchChange('state', val);
                                }}
                            />
                        )}
                    />

                    <Button width="w-[86px]" variant="navy" fontWeight="bold" type="submit">
                        검색
                    </Button>
                </div>
            </section>
        </form>
    );
};

export default SearchSection;
