import { Select } from 'antd';
import { SearchType } from '.';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['전체', '신청', '반려', '거절'];
const COUNT_DROPDOWN_ITEMS_CONDITION = [
    { value: '', label: '전체' },
    { value: 'APPLY', label: '신청' },
    { value: 'APPROVE', label: '반려' },
    { value: 'REJECT', label: '거절' },
    { value: 'REMOVE', label: '삭제' },
];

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
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>

                    <div className="flex h-[44px] w-[346px] items-center gap-2.5">
                        <Select
                            defaultValue={searchState.range}
                            value={searchState.range}
                            onChange={(value) => onSearchChange('range', value)}
                            options={COUNT_DROPDOWN_ITEMS_CONDITION}
                            className="h-[44px] flex-1"
                            showSearch={true}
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
