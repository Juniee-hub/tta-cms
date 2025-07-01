import { SearchType } from '.';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    date: Record<string, Date | null>;
    setDate: (date: Record<string, Date | null>) => void;
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ date, setDate, searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center ">
                <div className="flex w-[479px] items-center gap-[10px]">
                    <h3 className="text-[15px] font-bold">등록일</h3>
                    <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => setDate({ ...date, registerStartDate: value })} />
                    ~
                    <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => setDate({ ...date, registerEndDate: value })} />
                </div>
                <div className="mx-6 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex w-[479px] items-center gap-[10px]">
                    <h3 className="text-[15px] font-bold">회의기간</h3>
                    <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => setDate({ ...date, meetingStartDate: value })} />
                    ~
                    <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => setDate({ ...date, meetingEndDate: value })} />
                </div>
                <div className="mx-6 h-10 w-[1px] bg-[#D9D9D9]" />
                <input
                    type="text"
                    placeholder="검색어를 입력하세요."
                    className="mr-[10px] flex flex-[1_0_0] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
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
