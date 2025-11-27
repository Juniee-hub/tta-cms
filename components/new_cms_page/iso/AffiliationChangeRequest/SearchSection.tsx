'use client';

import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { AFFILIATION_CHANGE_REQUEST } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);

    useEffect(() => {
        setLocalSearchState(searchState);
    }, [searchState]);

    const labelHandler = (value: string, label: string) => {
        if (!value || value === '전체' || value === '') {
            return label;
        }
        return `${value}`;
    };

    const handleSubmit = () => {
        onSubmit(localSearchState);
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label="상태"
                    width="w-[160px]"
                    items={AFFILIATION_CHANGE_REQUEST.STATE}
                    currentValue={localSearchState.status || '전체'}
                    onChangeValue={(value) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            status: value,
                        }))
                    }
                />
                <Dropdown
                    label={labelHandler(localSearchState.memberType, '회원구분')}
                    width="w-[160px]"
                    items={AFFILIATION_CHANGE_REQUEST.MEMBER_TYPE}
                    currentValue={localSearchState.memberType || '전체'}
                    onChangeValue={(value) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            memberType: value,
                        }))
                    }
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={labelHandler(localSearchState.keyword, '전체')}
                    width="w-[160px]"
                    items={AFFILIATION_CHANGE_REQUEST.KEYWORD}
                    currentValue={localSearchState.keyword || '전체'}
                    onChangeValue={(value) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            keyword: value,
                        }))
                    }
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={localSearchState.searchValue}
                    onChange={(e) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            searchValue: e.target.value,
                        }))
                    }
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
