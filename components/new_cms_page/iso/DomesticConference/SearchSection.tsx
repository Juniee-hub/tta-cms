import { useEffect, useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { DOMESTIC_CONFERENCE } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

const DEFAULT_OPTION = '전체';

const KEYWORD_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_OPTION]: '0',
    회의명: '1',
    회의장소: '2',
    첨부파일명: '3',
    회의내용: '4',
};
const KEYWORD_VALUE_TO_LABEL = Object.entries(KEYWORD_LABEL_TO_VALUE).reduce<Record<string, string>>((acc, [label, value]) => {
    acc[value] = label;
    return acc;
}, {});

const COMMITTEE_LABEL_TO_VALUE: Record<string, string> = {
    [DEFAULT_OPTION]: '',
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};
const COMMITTEE_VALUE_TO_LABEL = Object.entries(COMMITTEE_LABEL_TO_VALUE).reduce<Record<string, string>>((acc, [label, value]) => {
    acc[value] = label;
    return acc;
}, {});

const withDefault = (value: string) => (value === DEFAULT_OPTION ? '' : value);

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [committeeType, setCommitteeType] = useState<string>(
        COMMITTEE_VALUE_TO_LABEL[searchState.searchValue2 ?? ''] ?? DEFAULT_OPTION
    );
    const [specializedCommitteeType, setSpecializedCommitteeType] = useState<string>(
        searchState.searchValue3 || DEFAULT_OPTION
    );
    const [keywordType, setKeywordType] = useState<string>(
        KEYWORD_VALUE_TO_LABEL[searchState.searchValue1 ?? '0'] ?? DEFAULT_OPTION
    );
    const [keyword, setKeyword] = useState<string>(searchState.searchValue ?? '');

    useEffect(() => {
        setCommitteeType(COMMITTEE_VALUE_TO_LABEL[searchState.searchValue2 ?? ''] ?? DEFAULT_OPTION);
        setSpecializedCommitteeType(searchState.searchValue3 || DEFAULT_OPTION);
        setKeywordType(KEYWORD_VALUE_TO_LABEL[searchState.searchValue1 ?? '0'] ?? DEFAULT_OPTION);
        setKeyword(searchState.searchValue ?? '');
    }, [searchState]);

    const handleSubmit = () => {
        onSubmit({
            searchValue1: KEYWORD_LABEL_TO_VALUE[keywordType] ?? '0',
            searchValue2: COMMITTEE_LABEL_TO_VALUE[committeeType] ?? '',
            searchValue3: withDefault(specializedCommitteeType),
            searchValue: keyword.trim(),
        });
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label="위원회 구분"
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.COMMITTEE_TYPE}
                    currentValue={committeeType}
                    onChangeValue={setCommitteeType}
                />
                <Dropdown
                    label="전문위원회"
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.SPECIALIZED_COMMITTEE_TYPE}
                    currentValue={specializedCommitteeType}
                    onChangeValue={setSpecializedCommitteeType}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Dropdown
                    label="검색 구분"
                    width="w-[250px]"
                    items={DOMESTIC_CONFERENCE.KEYWORD}
                    currentValue={keywordType}
                    onChangeValue={setKeywordType}
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력하세요."
                    className="flex-[1_0_0]"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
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
