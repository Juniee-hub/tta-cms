import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import { ControlCheckbox } from '@/components/new_cms/common/form/Checkbox';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    totalNum: number;
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
    onReset: () => void;
}

const SearchSection = ({ totalNum, searchState, onSearchChange, onSubmit, onReset }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const styles = { horizontalBar: `w-[1px] h-[34px] bg-[#d9d9d9]` };

    function onMakeYearDropDownItems() {
        let arr: number[] = [];
        for (let i = 1994; i <= 2025; i++) {
            arr.push(i);
        }
        return arr;
    }
    const YEAR_CATE_DROPDOWN_ITEMS = onMakeYearDropDownItems();

    function handleResetYear() {
        onSearchChange('yearCate', '선택');
        onSearchChange('yearDate', undefined);
    }

    function handleResetAll() {
        onReset();
    }

    return (
        <section className="mt-5 flex flex-[1_0_0] flex-col items-center gap-[10px] bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex items-center  gap-[20px] border-b-[1px] border-b-[#d9d9d9] pb-2.5">
                    <Label text="표준구분" width="w-[60px]" className="font-bold" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.standardClassification)}
                        items={['일반표준', '잠정표준']}
                        currentValue={searchState.standardClassification}
                        onChangeValue={(value) => onSearchChange('standardClassification', value)}
                        className="h-[44px] min-w-[250px] max-w-[250px]"
                    />
                    <span className={cn(styles.horizontalBar)}></span>
                    <div className="flex items-center gap-[10px]">
                        <Label text="대상년도" width="w-[60px]" className="font-bold" />
                        <Dropdown
                            label={onChangeDropdownLabel('10', searchState.yearCate)}
                            items={YEAR_CATE_DROPDOWN_ITEMS}
                            currentValue={searchState.yearCate}
                            onChangeValue={(value) => onSearchChange('yearCate', value)}
                            className="min-w-[180px] max-w-[180px]"
                        />
                        <FormInputCalendar name="yearDate" defaultValue={searchState.yearDate?.toString()} onChange={(value) => onSearchChange('yearDate', value)} width="w-[150px]" />

                        <Button variant="blue" onClick={handleResetYear} width="w-[80px]" fontWeight="bold">
                            초기화
                        </Button>
                    </div>
                    <span className={cn(styles.horizontalBar)}></span>
                    <div className="flex items-center gap-[12px]">
                        <Label text="유지보수대상만 검색" width="w-auto" className="whitespace-nowrap font-bold" onClick={() => onSearchChange('isOnlyMaintenance', !searchState.isOnlyMaintenance)} />
                        <ControlCheckbox isChecked={searchState.isOnlyMaintenance} onChange={(value) => onSearchChange('isOnlyMaintenance', value)} />
                    </div>
                    <span className={cn(styles.horizontalBar)}></span>
                    <Label text="최종표준구분" width="w-auto" className="whitespace-nowrap font-bold" />
                    <Dropdown
                        label={onChangeDropdownLabel('10', searchState.finalClassification)}
                        items={['최종표준만보기', '전체보기']}
                        currentValue={searchState.finalClassification}
                        onChangeValue={(value) => onSearchChange('finalClassification', value)}
                        className="min-w-[250px] max-w-[250px]"
                    />
                </div>
                <div className="flex items-center  gap-[20px] border-b-[1px] border-b-[#d9d9d9] pb-2.5">
                    <Label text="리스트 수" width="w-[60px]" className="whitespace-nowrap font-bold" />
                    <Input name="리스트 수" onChange={(value) => onSearchChange('size', value.currentTarget.value)} value={searchState.size.toString()} className="w-[250px]" />
                    <span className={cn(styles.horizontalBar)}></span>
                    <div className="flex items-center gap-[10px]">
                        <Label text="Total" width="w-[60px]" className="font-bold" />
                        <Label text={totalNum + '건'} />
                    </div>
                </div>
            </div>
            <div className="flex  justify-center gap-[12px]">
                <Button variant="navy" onClick={onSubmit} width="w-[80px]" fontWeight="bold">
                    검색
                </Button>
                <Button variant="default" onClick={handleResetAll} width="w-[80px]" fontWeight="bold">
                    초기화
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
