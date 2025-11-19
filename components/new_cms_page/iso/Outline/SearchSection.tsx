import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { OUTLINE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

const SearchSection = ({ searchState, onSubmit }: Props) => {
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
                    label="전문위원회"
                    width="w-[250px]"
                    items={OUTLINE.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={localSearchState.specializedCommittee}
                    onChangeValue={(value) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            specializedCommittee: value,
                        }))
                    }
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Input
                    name="searchKeyword"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={localSearchState.searchKeyword}
                    onChange={(e) =>
                        setLocalSearchState((prev) => ({
                            ...prev,
                            searchKeyword: e.target.value,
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
