import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MEMBER } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: <K extends keyof SearchType>(key: K, value: SearchType[K]) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={searchState.sortCount}
                    width="w-[160px]"
                    items={MEMBER.SORT_COUNT}
                    currentValue={searchState.sortCount}
                    onChangeValue={(value) => onSearchChange('sortCount', value as SearchType['sortCount'])}
                />
                <Dropdown
                    label={searchState.sortType}
                    width="w-[160px]"
                    items={MEMBER.SORT_ADMIN_TYPE}
                    currentValue={searchState.sortType}
                    onChangeValue={(value) => onSearchChange('sortType', value as SearchType['sortType'])}
                />
                <Dropdown
                    label={searchState.sortOption}
                    width="w-[160px]"
                    items={MEMBER.SORT_OPTION}
                    currentValue={searchState.sortOption}
                    onChangeValue={(value) => onSearchChange('sortOption', value as SearchType['sortOption'])}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={searchState.adminRole}
                    width="w-[160px]"
                    items={MEMBER.ADMIN_ROLE}
                    currentValue={searchState.adminRole}
                    onChangeValue={(value) => onSearchChange('adminRole', value as SearchType['adminRole'])}
                />
                <Dropdown
                    label={searchState.state}
                    width="w-[160px]"
                    items={MEMBER.STATE}
                    currentValue={searchState.state}
                    onChangeValue={(value) => onSearchChange('state', value as SearchType['state'])}
                />
                <Dropdown
                    label={searchState.type}
                    width="w-[160px]"
                    items={MEMBER.TYPE}
                    currentValue={searchState.type}
                    onChangeValue={(value) => onSearchChange('type', value as SearchType['type'])}
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            onSubmit();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
