import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import { TERM } from '@/lib/data/tdc/dropdown';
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

    const ColumnDivider = () => {
        return <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;
    };

    const RowDivider = () => {
        return <div className="w-full border-t bg-[#CDD1D0]" />;
    };

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="표제어" />
                    <Input name="title" className="w-[400px]" placeholder="표제어를 입력하세요." />
                    <Dropdown
                        label={labelHandler('선택', searchState.match)}
                        items={TERM.MATCH_TYPES}
                        currentValue={searchState.match}
                        onChangeValue={(value) => onSearchChange('match', value)}
                        width="w-[258px]"
                    />
                    <ColumnDivider />
                    <div className="flex items-center gap-[10px]">
                        <Label title="등록일" />
                        <InputCalendar name="startDate" width="w-[200px]" onChange={(value) => onStartDateChange(value)} />
                        ~
                        <InputCalendar name="endDate" width="w-[200px]" onChange={(value) => onEndDateChange(value)} />
                    </div>
                </div>

                <RowDivider />

                <div className="flex flex-[1_0_0] items-center">
                    <Label title="내용" />
                    <Input name="content" className="w-[400px]" placeholder="내용을 입력하세요." />
                    <ColumnDivider />
                    <Label title="용어번호" />
                    <Input name="termNumberFront" className="w-[200px]" />
                    ~
                    <Input name="termNumberBack" className="w-[200px]" />
                </div>

                <RowDivider />

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Label title="이력조회" />
                    <CheckBox id="history" onChange={() => {}} content="" />
                    <ColumnDivider />
                    <Label title="색인" />
                    <Dropdown
                        label={labelHandler('선택', searchState.sort)}
                        items={TERM.SORT}
                        currentValue={searchState.sort}
                        onChangeValue={(value) => onSearchChange('sort', value)}
                        width="w-[258px]"
                    />
                    <ColumnDivider />
                    <Label title="상태" />
                    <Dropdown
                        label={labelHandler('전체', searchState.state)}
                        items={TERM.DETAIL_STATE}
                        currentValue={searchState.state}
                        onChangeValue={(value) => onSearchChange('state', value)}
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
