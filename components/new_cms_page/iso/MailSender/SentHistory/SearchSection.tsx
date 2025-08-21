import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { SearchType } from '.';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
    setDate: React.Dispatch<React.SetStateAction<{ startDate: Date | null; endDate: Date | null }>>;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit, setDate }: Props) => {
    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[52px] content-center">{title}</h3>;
    };

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="발송일" />
                    <FormInputCalendar name="startDate" width="w-[250px]" onChange={(value) => setDate((prev) => ({ ...prev, startDate: value }))} />
                    ~
                    <FormInputCalendar name="endDate" width="w-[250px]" onChange={(value) => setDate((prev) => ({ ...prev, endDate: value }))} />
                </div>

                <div className="w-full border-t bg-[#CDD1D0]" />

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Input name="search" placeholder="검색어를 입력하세요." className="flex-[1_0_0]" value={searchState.searchValue} onChange={(e) => onSearchChange('searchValue', e.target.value)} />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
