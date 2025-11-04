import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MENTORING } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '선택' ? currentValue : label}`;
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={searchState.sortCount}
                    width="w-[160px]"
                    items={MENTORING.SORT_COUNT}
                    currentValue={searchState.sortCount}
                    onChangeValue={(value) => onSearchChange('sortCount', value)}
                />
                <Dropdown
                    label={searchState.sortType}
                    width="w-[160px]"
                    items={MENTORING.PLAN.SORT_TYPE}
                    currentValue={searchState.sortType}
                    onChangeValue={(value) => onSearchChange('sortType', value)}
                />
                <Dropdown
                    label={searchState.sortOption}
                    width="w-[160px]"
                    items={MENTORING.SORT_OPTION}
                    currentValue={searchState.sortOption}
                    onChangeValue={(value) => onSearchChange('sortOption', value)}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={labelHandler('지원분야', searchState.fieldType)}
                    width="w-[200px]"
                    items={MENTORING.PLAN.FIELD_TYPE}
                    currentValue={searchState.fieldType}
                    onChangeValue={(value) => onSearchChange('fieldType', value)}
                />
                <Dropdown
                    label={labelHandler('목표 표준화 기구', searchState.targetStandardizationOrg)}
                    width="w-[200px]"
                    items={MENTORING.PLAN.TARGET_STANDARDIZATION_ORG}
                    currentValue={searchState.targetStandardizationOrg}
                    onChangeValue={(value) => onSearchChange('targetStandardizationOrg', value)}
                />
                <Dropdown
                    label={labelHandler('멘토링 구분', searchState.mentoringType)}
                    width="w-[200px]"
                    items={MENTORING.PLAN.MENTORING_TYPE}
                    currentValue={searchState.mentoringType}
                    onChangeValue={(value) => onSearchChange('mentoringType', value)}
                />
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="flex-[1_0_0]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
