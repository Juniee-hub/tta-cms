import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-[1100px] flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[510px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={searchState.searchValue}
                        onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    />
                    <div className="flex h-[44px] w-[346px] items-center gap-2.5">
                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                            검색
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
