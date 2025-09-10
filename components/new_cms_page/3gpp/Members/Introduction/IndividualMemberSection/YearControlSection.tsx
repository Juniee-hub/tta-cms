import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';

interface Props {
    years: string[];
    actions: {
        YearDropdownChange: (value: string) => void;
        handleYearControlModal: () => void;
        handleYearSubmit: (value: string) => void;
    };
    currentYear: string;
}

const YearControlSection = ({ years, actions, currentYear }: Props) => {
    return (
        <section className={`my-6 flex border-y border-[#CDD1D0] *:min-h-16 *:content-center`}>
            <div className="flex w-[184px] items-center gap-[10px] bg-[#F4F5F6] pl-6 font-semibold">
                <h3 className="">연도관리</h3>
                <Button width="w-[74px]" fontWeight="bold" onClick={actions.handleYearControlModal}>
                    수정
                </Button>
            </div>
            <div className="flex gap-5 p-[10px]">
                <Dropdown width="w-[520px]" label={currentYear} items={years} currentValue={currentYear} onChangeValue={actions.YearDropdownChange} />
                <Button width="w-[74px]" fontWeight="bold" variant="navy" onClick={() => actions.handleYearSubmit(currentYear)}>
                    선택
                </Button>
            </div>
        </section>
    );
};

export default YearControlSection;
