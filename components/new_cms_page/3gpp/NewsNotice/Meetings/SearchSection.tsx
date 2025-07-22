import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import { NEWS_NOTICE } from '@/lib/data/3gpp/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <h3 className="text-[15px] font-bold">상태</h3>
                <Dropdown
                    label={labelHandler('전체', searchState.state)}
                    items={NEWS_NOTICE.STATE}
                    currentValue={searchState.state}
                    onChangeValue={(value) => onSearchChange('state', value)}
                    width="w-[230px]"
                />

                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="w-[83px] text-[15px] font-bold">워킹그룹</h3>
                <Dropdown
                    label={labelHandler('전체', searchState.workingGroup)}
                    items={NEWS_NOTICE.WORKING}
                    currentValue={searchState.workingGroup}
                    onChangeValue={(value) => onSearchChange('workingGroup', value)}
                    width="w-[230px]"
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex w-[535px] items-center gap-2">
                    <h3 className="text-[15px] font-bold">Meeting Date</h3>
                    <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onStartDateChange(value)} />
                    ~
                    <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onEndDateChange(value)} />
                </div>
            </section>

            <div className="flex flex-[1_0_0] bg-[#ECF2FE]">
                <div className="mx-5 w-full border-t border-[#CDD1D0]" />
            </div>

            <section className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <h3 className="text-[15px] font-bold">구분</h3>
                <Dropdown
                    label={labelHandler('전체', searchState.classification)}
                    items={NEWS_NOTICE.CLASSIFICATION}
                    currentValue={searchState.classification}
                    onChangeValue={(value) => onSearchChange('classification', value)}
                    width="w-[230px]"
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <h3 className="text-[15px] font-bold">TTA 주최여부</h3>
                <Dropdown
                    label={labelHandler('전체', searchState.isHost)}
                    items={NEWS_NOTICE.IS_HOST}
                    currentValue={searchState.isHost}
                    onChangeValue={(value) => onSearchChange('isHost', value)}
                    width="w-[230px]"
                />
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex h-11 items-center justify-center gap-[10px]">
                    <div className="flex h-11 w-[566px] items-center gap-[10px]">
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요."
                            className="flex w-[440px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                            value={searchState.searchValue}
                            onChange={(e) => onSearchChange('searchValue', e.target.value)}
                        />
                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                            검색
                        </button>
                    </div>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
