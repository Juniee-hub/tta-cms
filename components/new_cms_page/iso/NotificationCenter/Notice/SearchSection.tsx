import { useState } from 'react';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSubmit: (searchState: SearchType) => void;
}

// 검색 유형 목록
const SEARCH_TYPE_LIST = ['제목', '작성일', '작성자 ID', '작성자명', '내용'];

// 검색 유형 매핑 (한글 -> 영문)
const SEARCH_TYPE_MAP: Record<string, string> = {
    '제목': 'title',
    '작성일': 'createdDate',
    '작성자 ID': 'creator',
    '작성자명': 'creatorNm',
    '내용': 'content',
};

// 검색 유형 역매핑 (영문 -> 한글)
const SEARCH_TYPE_REVERSE_MAP: Record<string, string> = {
    'title': '제목',
    'createdDate': '작성일',
    'creator': '작성자 ID',
    'creatorNm': '작성자명',
    'content': '내용',
};

const SearchSection = ({ searchState, onSubmit }: Props) => {
    const [localSearchState, setLocalSearchState] = useState<SearchType>({
        ...searchState,
        searchType: SEARCH_TYPE_REVERSE_MAP[searchState.searchType] || '제목',
    });

    const handleSubmit = () => {
        const submitState = {
            ...localSearchState,
            searchType: SEARCH_TYPE_MAP[localSearchState.searchType] || 'title',
        };
        onSubmit(submitState);
    };

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Dropdown
                        label="검색 유형"
                        items={SEARCH_TYPE_LIST}
                        currentValue={localSearchState.searchType}
                        onChangeValue={(value) =>
                            setLocalSearchState({ ...localSearchState, searchType: value })
                        }
                        width="w-[250px]"
                    />
                    <Input
                        name="keyword"
                        placeholder="검색어를 입력하세요."
                        className="w-[770px]"
                        value={localSearchState.keyword}
                        onChange={(e) => setLocalSearchState({ ...localSearchState, keyword: e.target.value })}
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
        </>
    );
};

export default SearchSection;
