import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { SCOPE_DROPDOWN_ITEMS, TECH_DROPDOWN_ITEMS, COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';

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
            <div className="flex h-11 w-[1100px] items-center gap-[10px]">
                <Dropdown label={labelHandler('국내/외', searchState.scope)} items={SCOPE_DROPDOWN_ITEMS} currentValue={searchState.scope} onChangeValue={(value) => onSearchChange('scope', value)} />
                <Dropdown label={labelHandler('기술분야', searchState.tech)} items={TECH_DROPDOWN_ITEMS} currentValue={searchState.tech} onChangeValue={(value) => onSearchChange('tech', value)} />
                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex h-11 w-[616px] items-center gap-[10px]">
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[400px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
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
