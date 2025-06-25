import { SearchType } from '.';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { TERM } from '@/lib/data/tdc/dropdown';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onStartDateChange, onEndDateChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <h3 className="w-[52px] text-[15px] font-bold">날짜</h3>
                <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />
                ~
                <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />
                <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="w-[52px] text-[15px] font-bold">상태</h3>
                <Dropdown label={searchState.state} items={TERM.STATE} currentValue={searchState.state} onChangeValue={(value) => onSearchChange('state', value)} width="w-[160px]" />
                <input
                    type="text"
                    placeholder="검색어를 입력하세요."
                    className="flex flex-[1_0_0] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                    value={searchState.searchValue}
                    onChange={(e) => onSearchChange('searchValue', e.target.value)}
                />
                <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                    검색
                </button>
            </div>
        </section>
    );
};

export default SearchSection;
