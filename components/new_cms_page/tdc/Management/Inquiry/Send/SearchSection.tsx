import Input from '@/components/ui/new-cms/Input';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    onStartDateChange: (value: Date) => void;
    onEndDateChange: (value: Date) => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit, onStartDateChange, onEndDateChange }: Props) => {
    return (
        <section className="mt-4 flex flex-[1_0_0] items-center justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <h3 className="w-[52px] text-[15px] font-bold">발신일</h3>
            <InputCalendar name="startDate" width="w-[250px]" onChange={(value) => onStartDateChange(value)} />
            ~
            <InputCalendar name="endDate" width="w-[250px]" onChange={(value) => onEndDateChange(value)} />
            <div className="mx-6 h-10 w-[1px] bg-[#CDD1D0]" />
            <h3 className="w-[52px] text-[15px] font-bold">검색</h3>
            <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-[503px]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
            <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                검색
            </Button>
        </section>
    );
};

export default SearchSection;
