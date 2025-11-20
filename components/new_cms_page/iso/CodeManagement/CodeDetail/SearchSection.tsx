import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';
import { CODE_MANAGEMENT } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[52px] content-center">{title}</h3>;
    };

    const RowDivider = () => {
        return <div className="w-full border-t bg-[#CDD1D0]" />;
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            onSubmit();
        }
    };

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="정렬" />
                    <Dropdown
                        label={searchState.sortCount}
                        items={CODE_MANAGEMENT.SORT_COUNT}
                        currentValue={searchState.sortCount}
                        onChangeValue={(value) => onSearchChange('sortCount', value)}
                        width="w-[250px]"
                    />
                    <Dropdown
                        label={searchState.sortKeyword}
                        items={CODE_MANAGEMENT.SORT_KEYWORD}
                        currentValue={searchState.sortKeyword}
                        onChangeValue={(value) => onSearchChange('sortKeyword', value)}
                        width="w-[250px]"
                    />
                    <Dropdown
                        label={searchState.sortType}
                        items={CODE_MANAGEMENT.SORT_TYPE}
                        currentValue={searchState.sortType}
                        onChangeValue={(value) => onSearchChange('sortType', value)}
                        width="w-[250px]"
                    />
                </div>

                <RowDivider />

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Label title="검색조건" />
                    <Dropdown
                        label={searchState.searchOption}
                        items={CODE_MANAGEMENT.CODE_DETAIL_SEARCH_OPTION}
                        currentValue={searchState.searchOption}
                        onChangeValue={(value) => onSearchChange('searchOption', value)}
                        width="w-[250px]"
                    />
                    <Input
                        name="search"
                        placeholder="검색어를 입력하세요."
                        className="flex-[1_0_0]"
                        value={searchState.searchKeyword}
                        onChange={(e) => onSearchChange('searchKeyword', e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
