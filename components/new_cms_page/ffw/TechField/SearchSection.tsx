import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import React, { useCallback, useEffect, useState } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType; // 초기 값 전달용 (부모에서 내려줌)
    onSubmit: (v: SearchType) => void; // 제출 시에만 부모로 올림
    // onSearchChange는 사용하지 않음 (즉시 반영 제거)
}

const SearchSection = React.memo(({ searchState, onSubmit }: Props) => {
    // ✅ 로컬 상태로만 관리 (타이핑해도 부모 리렌더 X)
    const [keyword, setKeyword] = useState(searchState.searchValue);
    const [count, setCount] = useState(searchState.count);

    // 부모의 초기값이 바뀌면 동기화 (예: 검색 후 다시 진입 등)
    useEffect(() => {
        setKeyword(searchState.searchValue);
        setCount(searchState.count);
    }, [searchState.searchValue, searchState.count]);

    const labelHandler = useCallback((label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    }, []);

    const handleSubmit = useCallback(() => {
        onSubmit({ count, searchValue: keyword.trim() });
    }, [onSubmit, count, keyword]);

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <form
                className="flex h-11 items-center justify-center gap-[10px]"
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
            >
                <div className="flex h-11 w-[866px] items-center gap-[10px]">
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[600px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={keyword} // 🔹 부모가 아닌 로컬 상태
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSubmit(); // 엔터로 제출
                        }}
                    />

                    <Dropdown
                        label={labelHandler('10', count)} // 🔹 로컬 count 사용
                        items={COUNT_DROPDOWN_ITEMS}
                        currentValue={count}
                        onChangeValue={(value) => setCount(value)} // 즉시 부모에 안 올림
                    />

                    <button
                        type="submit" // 🔹 버튼으로 제출
                        className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white"
                    >
                        검색
                    </button>
                </div>
            </form>
        </section>
    );
});

SearchSection.displayName = 'SearchSection';
export default SearchSection;
