import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

const RowLineBar = () => {
    return (
        <div className="flex flex-[1_0_0] bg-[#ECF2FE]">
            <div className="mx-5 w-full border-t border-[#CDD1D0]" />
        </div>
    );
};

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    return (
        <>
            <section className="mt-5 flex flex-[1_0_0] items-center gap-5 bg-[#ECF2FE] p-[16px_20px] text-[15px] font-bold">
                <h3 className="h-11 content-center">문헌 유형</h3>
                <Dropdown
                    label={labelHandler('선택', searchState.category)}
                    items={TECH_DOCUMENT.CATEGORY}
                    currentValue={searchState.category}
                    onChangeValue={(value) => onSearchChange('category', value)}
                    width="w-[300px]"
                />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>담당 그룹</h3>
                <Dropdown
                    label={labelHandler('선택', searchState.workingGroup)}
                    items={TECH_DOCUMENT.WORKING}
                    currentValue={searchState.workingGroup}
                    onChangeValue={(value) => onSearchChange('workingGroup', value)}
                    width="w-[300px]"
                />

                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>파일 형태</h3>
                <Dropdown
                    label={labelHandler('선택', searchState.classification)}
                    items={TECH_DOCUMENT.CLASSIFICATION}
                    currentValue={searchState.classification}
                    onChangeValue={(value) => onSearchChange('classification', value)}
                    width="w-[300px]"
                />
            </section>

            <RowLineBar />

            <section className="flex flex-[1_0_0] items-center gap-5 bg-[#ECF2FE] p-[16px_20px] text-[15px] font-bold ">
                <h3>문서 번호</h3>
                <Input name="documentNumber" className="w-[300px]" />
                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>규격 번호</h3>
                <Input name="standardNumber" className="w-[300px]" />
                <div className="h-10 w-[1px] bg-[#D9D9D9]" />
                <h3>규격 버전</h3>
                <Input name="standardVersion" className="w-[300px]" />
            </section>

            <RowLineBar />

            <section className="flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
                <div className="flex items-center gap-[10px]">
                    <h3 className="mr-[10px] w-14 text-[15px] font-bold">등록일</h3>
                    <InputCalendar name="startDate" width="w-[300px]" onChange={(value) => onStartDateChange(value)} />
                    ~
                    <InputCalendar name="endDate" width="w-[300px]" onChange={(value) => onEndDateChange(value)} />
                </div>
                <div className="mx-5 h-10 w-[1px] bg-[#D9D9D9]" />
                <div className="flex h-11 items-center justify-center gap-[10px]">
                    <div className="flex h-11 w-[465px] items-center gap-[10px]">
                        <input
                            type="text"
                            placeholder="검색어를 입력하세요."
                            className="flex w-[345px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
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
