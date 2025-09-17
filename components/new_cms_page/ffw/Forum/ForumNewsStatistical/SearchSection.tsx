import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Button from '@/components/ui/new-cms/Button';
import { TECH_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { SearchType } from '.';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center bg-[#ECF2FE] p-[20px_200px]">
            <div className="flex h-11 w-[278px] items-center gap-[10px]">
                <Button width="w-[86px]" fontWeight="bold" onClick={() => onSearchChange('type', 'day')} variant={searchState.type === 'day' ? 'blue' : 'default'}>
                    일별
                </Button>
                <Button width="w-[86px]" fontWeight="bold" onClick={() => onSearchChange('type', 'week')} variant={searchState.type === 'week' ? 'blue' : 'default'}>
                    주별
                </Button>
                <Button width="w-[86px]" fontWeight="bold" onClick={() => onSearchChange('type', 'month')} variant={searchState.type === 'month' ? 'blue' : 'default'}>
                    월별
                </Button>
            </div>
            <div className="mx-6 h-10 w-[1px] bg-[#D9D9D9]" />
            <div className="flex h-11 flex-[1_0_0] items-center gap-[10px]">
                <span className="flex items-center pr-6 text-[15px] font-medium">검색일자</span>
                <FormInputCalendar name="startDate" width="w-[186px]" value={searchState.startDate} onChange={(value) => onSearchChange('startDate', value.toISOString().split('T')[0])} />
                {/*~*/}
                {/*<FormInputCalendar name="endDate" width="w-[186px]" onChange={(value) => onSearchChange('endDate', value.toISOString().split('T')[0])} />*/}
                <Dropdown width={'w-[150px]'} label={searchState.tech} items={TECH_DROPDOWN_ITEMS} currentValue={searchState.tech} onChangeValue={(value) => onSearchChange('tech', value)} />
                <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                    검색
                </button>
            </div>
        </section>
    );
};

export default SearchSection;
