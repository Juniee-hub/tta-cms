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
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <h3 className="w-[52px] text-[15px] font-bold">발신일</h3>
                <InputCalendar name="startDate" width="w-[250px]" onChange={(value) => onStartDateChange(value)} />
                ~
                <InputCalendar name="endDate" width="w-[250px]" onChange={(value) => onEndDateChange(value)} />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex h-11 w-full items-center gap-[10px]">
                <Input name="searchValue" placeholder="검색어를 입력하세요." className="w-full" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
