import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/new-cms/Button';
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
    const ORG_DROPDOWN_ITEMS = [
        '전략계획위원회',
        '5G 특별기술위원회',
        '지능정보기반 기술위원회',
        '통신망 기술위원회',
        'ICT 융합 기술위원회',
        '정보보호 기술위원회',
        '소프트웨어/콘텐츠 기술위원회',
        '방송 기술위원회',
        '전파/이동통신 기술위원회',
    ];
    const KEYWORD_CATE_DROPDOWN_ITEMS = ['표준명', '표준번호', '검토결과', '담당PG'];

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

                    <Label text="대상년도" width="w-[69px]" className="font-bold" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.yearCate)}
                        items={YEAR_CATE_DROPDOWN_ITEMS}
                        currentValue={searchState.yearCate}
                        onChangeValue={(value) => onSearchChange('yearCate', value)}
                        className="h-[44px] min-w-[250px] max-w-[250px]"
                    />
                </div>
                <div className="flex items-center  gap-[20px] border-b-[1px] border-b-[#d9d9d9] pb-2.5">
                    <Label text="위원회" width="w-[60px]" className="font-bold" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.org)}
                        items={ORG_DROPDOWN_ITEMS}
                        currentValue={searchState.org}
                        onChangeValue={(value) => onSearchChange('org', value)}
                        className="h-[44px] min-w-[250px] max-w-[250px]"
                    />
                    <span className={cn(styles.horizontalBar)}></span>
                    <Label text="키워드 검색" width="w-auto" className="whitespace-nowrap font-bold" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.keywordCate)}
                        items={KEYWORD_CATE_DROPDOWN_ITEMS}
                        currentValue={searchState.keywordCate}
                        onChangeValue={(value) => onSearchChange('keywordCate', value)}
                        className="min-w-[250px] max-w-[250px]"
                    />
                    <Input value={searchState.keywordValue} onChange={(value) => onSearchChange('keywordValue', value.currentTarget.value)} name="keywordValue" className="w-[500px]" />
                    <Button variant="navy" onClick={onSubmit} width="w-[80px]" fontWeight="bold">
                        검색
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
