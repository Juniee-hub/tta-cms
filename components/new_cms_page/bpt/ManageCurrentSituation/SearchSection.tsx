import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['전체 회원사', '현재 활동중인 회원사', '삭제', '탈퇴', '제명된 회원사'];
const onMakeCountDropdonwItemsCondition2 = () => {
    let arr: string[] = [];
    for (let i = 2008; i <= 2025; i++) {
        let item = i.toString();
        arr.push(item);
    }
    return arr;
};
const COUNT_DROPDOWN_ITEMS_CONDITION_2 = onMakeCountDropdonwItemsCondition2();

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
            <div className="flex  w-[1100px] flex-col  gap-[10px]">
                <div className="flex h-11 w-[695.5px] items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>

                    <div className="flex h-[44px] grow items-center gap-2.5">
                        <Dropdown
                            label={labelHandler('전체 회원사', searchState.range)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                            currentValue={searchState.range}
                            onChangeValue={(value) => onSearchChange('range', value)}
                        />
                        <Dropdown
                            label={labelHandler('YYYY년', searchState.year)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_2}
                            currentValue={searchState.year}
                            onChangeValue={(value) => onSearchChange('year', value)}
                        />
                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                            검색
                        </button>
                    </div>
                </div>
                <div className="flex h-11 w-[695.5px] items-center  gap-[20px]">
                    <label className=" text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="name">
                        업체명 검색
                    </label>
                    <div className="flex h-[44px] grow items-center gap-2.5">
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요."
                            className="flex w-[510px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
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
