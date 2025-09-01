import { Select } from 'antd';
import { useEffect, useState } from 'react';
import { SearchType } from '.';

interface Props {
    searchState: SearchType; // 현재 적용된 검색 상태 (부모에서 내려옴)
    onSubmit: (next: SearchType) => void; // 제출 시 부모에 전달
}

const SearchSection = ({ searchState, onSubmit }: Props) => {
    // ✅ 입력 전용 로컬 상태 (버튼 클릭 시에만 부모로 반영)
    const [q, setQ] = useState(searchState.searchValue);
    const [limit, setLimit] = useState<number>(searchState.limit ?? 10);

    // 부모가 바뀌면 로컬 상태 동기화
    useEffect(() => {
        setQ(searchState.searchValue ?? '');
        setLimit(searchState.limit ?? 10);
    }, [searchState.searchValue, searchState.limit]);

    const handleSubmit = () => {
        onSubmit({ searchValue: q.trim(), limit });
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>

                    <div className="flex h-[44px] items-center gap-2.5">
                        <input
                            id="search-condition"
                            type="text"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSubmit();
                            }}
                            placeholder="검색어를 입력하세요."
                            className="flex w-[509px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        />

                        <Select
                            value={limit}
                            onChange={(v) => setLimit(Number(v))}
                            // allowClear 시 undefined가 들어올 수 있어 방어
                            onClear={() => setLimit(10)}
                            options={[
                                { label: 2, value: 2 },
                                { label: 10, value: 10 },
                                { label: 20, value: 20 },
                                { label: 30, value: 30 },
                                { label: 50, value: 50 },
                                { label: 100, value: 100 },
                            ]}
                            showSearch={false}
                            placeholder={'표기 갯수'}
                            className="h-[44px] w-[150px]"
                        />

                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={handleSubmit}>
                            검색
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
