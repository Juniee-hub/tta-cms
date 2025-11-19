import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: (nextSearchState: SearchType) => void;
}

const SEARCH_FIELD_LABEL_TO_VALUE: Record<string, SearchType['searchField']> = {
    '정보주체 ID': 'infoSubjectId',
    '정보주체 이름': 'infoSubjectNm',
    '취급자 정보 ID': 'handlerId',
    '취급자 정보 이름': 'handlerNm',
    목적: 'title',
};

const SEARCH_FIELD_ITEMS = Object.keys(SEARCH_FIELD_LABEL_TO_VALUE);

const toLabel = (value: string) => {
    const entry = Object.entries(SEARCH_FIELD_LABEL_TO_VALUE).find(([, fieldValue]) => fieldValue === value);
    return entry ? entry[0] : '정보주체 ID';
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const currentLabel = toLabel(searchState.searchField);

    const handleSubmit = () => {
        onSubmit({
            searchField: searchState.searchField,
            searchKeyword: searchState.searchKeyword,
        });
    };

    return (
        <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
            <div className="flex flex-[1_0_0] items-center gap-3">
                <Dropdown
                    width="w-[250px]"
                    label="검색 구분"
                    items={SEARCH_FIELD_ITEMS}
                    currentValue={currentLabel}
                    onChangeValue={(label) => {
                        const nextField = SEARCH_FIELD_LABEL_TO_VALUE[label] ?? 'infoSubjectId';
                        onSearchChange('searchField', nextField);
                    }}
                />
                <Input
                    name="privacyHistorySearch"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={searchState.searchKeyword}
                    onChange={(e) => onSearchChange('searchKeyword', e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSubmit();
                        }
                    }}
                />
                <Button
                    width="w-[86px]"
                    variant="navy"
                    fontWeight="bold"
                    onClick={handleSubmit}
                >
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
