'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import React, { useCallback, useRef, useState } from 'react';
import { SearchType } from '.';

interface Props {
    defaultValues: SearchType; // 초기 표시용
    onSubmit: (v: SearchType) => void;
}

// 불필요한 리렌더 방지
const SearchSection = React.memo(({ defaultValues, onSubmit }: Props) => {
    const inputRef = useRef<HTMLInputElement>(null);

    // 드롭다운 라벨/값 갱신용 로컬 상태 (부모 리렌더와 무관)
    const [count, setCount] = useState(defaultValues.count);

    const labelHandler = useCallback((label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    }, []);

    const handleSubmit = useCallback(() => {
        const keyword = inputRef.current?.value?.trim() ?? '';
        onSubmit({
            count,
            searchValue: keyword,
        });
    }, [onSubmit, count]);

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex h-11 items-center justify-center gap-[10px]">
                <div className="flex h-11 w-[866px] items-center gap-[10px]">
                    {/* ✅ uncontrolled: 타이핑해도 부모/자식 state 업데이트 없음 */}
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[600px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        defaultValue={defaultValues.searchValue}
                        ref={inputRef}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSubmit();
                        }}
                    />

                    <Dropdown label={labelHandler('10', count)} items={COUNT_DROPDOWN_ITEMS} currentValue={count} onChangeValue={(value) => setCount(value)} />

                    <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={handleSubmit}>
                        검색
                    </button>
                </div>
            </div>
        </section>
    );
});

SearchSection.displayName = 'SearchSection';
export default SearchSection;
