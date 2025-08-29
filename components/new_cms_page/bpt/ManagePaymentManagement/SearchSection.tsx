'use client';
import { useState } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    // 입력 중인 값은 로컬로 보관, 버튼 누를 때만 부모로 반영
    const [keyword, setKeyword] = useState(searchState.searchValue ?? '');

    const triggerSearch = () => {
        onSearchChange('searchValue', keyword.trim());
        onSubmit(); // 보통 1페이지로 리셋
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-[1100px] flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>
                    <input
                        id="search-condition"
                        type="text"
                        placeholder="검색어를 입력하세요."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault();
                                triggerSearch();
                            }
                        }}
                        className="flex w-[510px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    />
                    <div className="flex h-[44px] w-[346px] items-center gap-2.5">
                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={triggerSearch} type="button">
                            검색
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
