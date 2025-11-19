import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import { INTERNATIONAL_CONFERENCE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

const SearchSection = ({ searchState, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>(searchState);

    useEffect(() => {
        setLocalSearchState(searchState);
    }, [searchState]);

    const handleSubmit = () => {
        onSubmit(localSearchState);
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label="위원회 구분"
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.COMMITTEE_TYPE}
                    currentValue={localSearchState.searchValue2}
                    onChangeValue={(value) =>
                        setLocalSearchState({ ...localSearchState, searchValue2: value })
                    }
                />
                <Dropdown
                    label="전문위원회"
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={localSearchState.searchValue3}
                    onChangeValue={(value) =>
                        setLocalSearchState({ ...localSearchState, searchValue3: value })
                    }
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex w-[535px] items-center gap-2">
                    <h3 className="text-[15px] font-bold">회의기간</h3>
                    <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onStartDateChange(value)} />
                    ~
                    <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onEndDateChange(value)} />
                </div>
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Dropdown
                    label="검색 대상"
                    width="w-[250px]"
                    items={INTERNATIONAL_CONFERENCE.KEYWORD}
                    currentValue={localSearchState.searchValue1}
                    onChangeValue={(value) =>
                        setLocalSearchState({ ...localSearchState, searchValue1: value })
                    }
                />
                <Input
                    name="searchKeyword"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={localSearchState.searchKeyword}
                    onChange={(e) =>
                        setLocalSearchState({ ...localSearchState, searchKeyword: e.target.value })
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
