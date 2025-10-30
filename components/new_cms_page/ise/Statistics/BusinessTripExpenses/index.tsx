'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { STATISTICS } from '@/lib/data/ise/dropdown';

interface Props {
    title: string;
}

//TODO: 추후 통계 영역 크기 지정 및 통계 api 연결 필요
const StatisticsBusinessTripExpenses = ({ title }: Props) => {
    const [searchState, setSearchState] = useState({
        year: '2021',
        searchValue: '',
    });

    const onSearch = () => {};

    return (
        <>
            <Title>{title} 통계</Title>
            <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                    <div className="flex items-center gap-[10px]">
                        <Dropdown label="년도" width="w-[250px]" items={STATISTICS.YEAR} currentValue={searchState.year} onChangeValue={(value) => setSearchState({ ...searchState, year: value })} />
                        <Input
                            name="searchValue"
                            placeholder="전문가 성명"
                            className="w-[250px]"
                            value={searchState.searchValue}
                            onChange={(e) => setSearchState({ ...searchState, searchValue: e.target.value })}
                        />
                    </div>
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSearch}>
                        검색
                    </Button>
                </div>
            </section>
            <section className=""></section>
        </>
    );
};

export default StatisticsBusinessTripExpenses;
