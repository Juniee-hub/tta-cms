import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
}

const SearchSection = ({ searchState, onSearchChange }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const styles = { horizontalBar: `w-[1px] h-[34px] bg-[#d9d9d9]` };

    function handleMakeYearDropDownItems() {
        let arr: number[] = [];
        for (let i = 1994; i <= 2025; i++) {
            arr.push(i);
        }
        arr.sort((a, b) => b - a);
        return arr;
    }
    const YEAR_CATE_DROPDOWN_ITEMS = handleMakeYearDropDownItems();

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-[10px] bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex items-center  gap-[20px] ">
                <Label text="기술위원회 제출년도" width="w-auto" className="font-bold" />
                <Dropdown
                    label={labelHandler('선택', searchState.year)}
                    items={YEAR_CATE_DROPDOWN_ITEMS}
                    currentValue={searchState.year}
                    onChangeValue={(value) => onSearchChange('year', value)}
                    className="h-[44px] min-w-[250px] max-w-[250px]"
                />
            </div>
        </section>
    );
};

export default SearchSection;
