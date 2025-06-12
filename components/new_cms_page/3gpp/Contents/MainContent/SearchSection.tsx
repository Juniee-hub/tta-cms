import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { CONTENT_CATEGORY_DROPDOWN_ITEMS, CONTENT_DISTINCTION_DROPDOWN_ITEMS } from '@/lib/data/3gpp/dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onStartDateChange, onEndDateChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <section className="mt-5 flex w-full items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 items-center gap-[10px]">
                <h3 className="text-[15px] font-bold">분류</h3>
                <Dropdown
                    label={labelHandler('선택', searchState.category)}
                    items={CONTENT_CATEGORY_DROPDOWN_ITEMS}
                    currentValue={searchState.category}
                    onChangeValue={(value) => onSearchChange('category', value)}
                    width="w-[200px]"
                />
                <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="text-[15px] font-bold">구분</h3>
                <Dropdown
                    label={labelHandler('선택', searchState.distinction)}
                    items={CONTENT_DISTINCTION_DROPDOWN_ITEMS}
                    currentValue={searchState.distinction}
                    onChangeValue={(value) => onSearchChange('distinction', value)}
                    width="w-[200px]"
                />
            </div>

            <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />

            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <h3 className="text-[15px] font-bold">기간</h3>
                <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />
                ~
                <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />
                <div className="mx-[14px] h-10 w-[1px] bg-[#D9D9D9]" />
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
