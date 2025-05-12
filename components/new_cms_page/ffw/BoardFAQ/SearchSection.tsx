import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const COUNT_DROPDOWN_ITEMS = ['10', '20', '50', '100'];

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
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex h-11 w-[1100px] items-center justify-center gap-[10px]">
                <div className="flex h-11 w-[866px] items-center gap-[10px]">
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[600px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={searchState.searchValue}
                        onChange={(e) => onSearchChange('searchValue', e.target.value)}
                    />
                    <Dropdown label={labelHandler('10', searchState.count)} items={COUNT_DROPDOWN_ITEMS} currentValue={searchState.count} onChangeValue={(value) => onSearchChange('count', value)} />
                    <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                        검색
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
