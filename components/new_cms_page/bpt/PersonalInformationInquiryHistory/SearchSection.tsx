import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import DateRangePicker from '@/components/new_cms/common/datepicker/DataRangePicker';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['전체', '등록', '수정'];
const COUNT_DROPDOWN_ITEMS_CONDITION_2 = ['전체', '정보주체ID', '정보주체 이름'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>

                    <div className="flex h-[44px] items-center gap-2.5">
                        <Dropdown
                            label={labelHandler('수행업무', searchState.performanceWork)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                            currentValue={searchState.performanceWork}
                            onChangeValue={(value) => onSearchChange('performanceWork', value)}
                            className="min-w-[250px]"
                        />
                        <Dropdown
                            label={labelHandler('키워드', searchState.keyword)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_2}
                            currentValue={searchState.keyword}
                            onChangeValue={(value) => onSearchChange('keyword', value)}
                            className="min-w-[250px]"
                        />
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요."
                            className="flex w-[509px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                            value={searchState.searchValue}
                            onChange={(e) => onSearchChange('searchValue', e.target.value)}
                        />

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
