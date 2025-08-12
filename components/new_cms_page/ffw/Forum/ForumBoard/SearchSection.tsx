'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { COUNT_DROPDOWN_ITEMS, SCOPE_DROPDOWN_ITEMS, TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { Control, Controller, UseFormHandleSubmit, UseFormWatch } from 'react-hook-form';

export interface SearchType {
    scope: string; // 예: '전체'
    tech: string; // 예: '전체'
    count: string; // 예: '10'
    searchValue: string; // 예: ''
}

interface Props {
    control: Control<SearchType>;
    watch: UseFormWatch<SearchType>;
    handleSubmit: UseFormHandleSubmit<SearchType>;
    onSubmit: (data: SearchType) => void; // 부모에서 받은 실제 submit 핸들러
}

const SearchSection = ({ control, watch, handleSubmit, onSubmit }: Props) => {
    const { scope, tech, count, searchValue } = watch();

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex h-11 w-[1100px] items-center gap-[10px]">
                    {/* scope */}
                    <Controller
                        name="scope"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                            <Dropdown label={labelHandler('국내/외', scope ?? value)} items={SCOPE_DROPDOWN_ITEMS} currentValue={value} onChangeValue={onChange} />
                        )}
                    />

                    {/* tech */}
                    <Controller
                        name="tech"
                        control={control}
                        render={({ field: { value, onChange } }) => (
                            <Dropdown label={labelHandler('기술분야', tech ?? value)} items={TECH_DROPDOWN_ITEMS} currentValue={value} onChangeValue={onChange} />
                        )}
                    />

                    <div className="h-10 w-[1px] bg-[#D9D9D9]" />

                    <div className="flex h-11 w-[616px] items-center gap-[10px]">
                        {/* searchValue */}
                        <Controller
                            name="searchValue"
                            control={control}
                            render={({ field }) => (
                                <input
                                    type="text"
                                    placeholder="검색어를 입력하세요."
                                    className="w/[400px] flex w-[400px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                                    {...field}
                                />
                            )}
                        />

                        {/* count */}
                        <Controller
                            name="count"
                            control={control}
                            render={({ field: { value, onChange } }) => (
                                <Dropdown label={labelHandler('10', count ?? value)} items={COUNT_DROPDOWN_ITEMS} currentValue={value} onChangeValue={onChange} />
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
