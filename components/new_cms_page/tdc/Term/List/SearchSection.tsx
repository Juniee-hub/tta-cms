import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';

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

    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[60px] content-center">{title}</h3>;
    };

    const Divider = () => {
        return <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;
    };

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="표제어" />
                    <Input name="title" className="w-[400px]" placeholder="표제어를 입력하세요." />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Divider />
                    <div className="flex items-center gap-[10px]">
                        <Label title="등록일" />
                        <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />
                        ~
                        <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />
                    </div>
                </div>

                <div className="flex flex-[1_0_0] items-center">
                    <Label title="내용" />
                    <Input name="content" className="w-[400px]" placeholder="내용을 입력하세요." />
                    <Divider />
                    <Label title="용어번호" />
                    <Input name="termNumberFront" className="w-[200px]" />
                    ~
                    <Input name="termNumberBack" className="w-[200px]" />
                </div>

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Label title="이력조회" />
                    <CheckBox id="history" onChange={() => {}} content="" />
                    <Divider />
                    <Label title="색인" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Divider />
                    <Label title="상태" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
