import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import { MEMBER } from '@/lib/data/ise/dropdown';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SORT_TYPE_OPTIONS = ['이름', '직급', '소속', '등록일'];
const STATE_OPTIONS = ['상태', '신청', '승인', '미승인'];
const SEARCH_TYPE_OPTIONS = ['전체', '이름', '소속', '이메일'];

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
                    onChangeValue={(value) => onSearchChange('sortCount', value)}
                />
                <Dropdown
                    label={searchState.sortType}
                    width="w-[160px]"
                    items={SORT_TYPE_OPTIONS}
                    currentValue={searchState.sortType}
                    onChangeValue={(value) => onSearchChange('sortType', value)}
                />
                <Dropdown
                    label={searchState.sortOption}
                    width="w-[160px]"
                    items={MEMBER.SORT_OPTION}
                    currentValue={searchState.sortOption}
                    onChangeValue={(value) => onSearchChange('sortOption', value)}
                />
                <Dropdown
                    label={searchState.memberType}
                    width="w-[160px]"
                    items={MEMBER.MEMBER_TYPE}
                    currentValue={searchState.memberType}
                    onChangeValue={(value) => onSearchChange('memberType', value)}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label={searchState.state}
                    width="w-[160px]"
                    items={STATE_OPTIONS}
                    currentValue={searchState.state}
                    onChangeValue={(value) => onSearchChange('state', value)}
                />
                <Dropdown
                    label={searchState.type}
                    width="w-[160px]"
                    items={SEARCH_TYPE_OPTIONS}
                    currentValue={searchState.type}
                    onChangeValue={(value) => onSearchChange('type', value)}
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