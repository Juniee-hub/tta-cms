import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string | number) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    sortCount: string;
    sortType: string;
    sortOption: string;
    type: string;
    startDate: string;
    endDate: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortType: '회의명',
        sortOption: '내림차순',
        type: '공식',
        startDate: '',
        endDate: '',
    });

    const [localSearchValue, setLocalSearchValue] = useState('');

    // 드롭다운 변경 핸들러 - 직접 API 파라미터 업데이트
    const handleSortCountChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, sortCount: value }));
        const sizeMap: { [key: string]: number } = {
            '10개': 10,
            '20개': 20,
            '30개': 30,
            '40개': 40,
            '50개': 50,
        };
        onSearchChange('size', sizeMap[value] || 10);
    };

    const handleSortTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, sortType: value }));
        const orderByMap: { [key: string]: string } = {
            '회의명': 'METG_NM',
            '이름': 'NM',
        };
        onSearchChange('orderBy', orderByMap[value] || 'METG_NM');
    };

    const handleSortOptionChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, sortOption: value }));
        const orderDirMap: { [key: string]: 'ASC' | 'DESC' } = {
            '오름차순': 'ASC',
            '내림차순': 'DESC',
        };
        onSearchChange('orderDir', orderDirMap[value] || 'DESC');
    };

    const handleTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, type: value }));
        const typeMap: { [key: string]: string } = {
            '공식': '01',
            '사실': '02',
            '기타': '03',
        };
        onSearchChange('stndOrgFileter', typeMap[value] || '');
    };

    const handleSearch = () => {
        // 회의명 또는 이름 검색
        if (dropdownItems.sortType === '회의명') {
            onSearchChange('metgNm', localSearchValue);
            onSearchChange('nm', '');
        } else if (dropdownItems.sortType === '이름') {
            onSearchChange('nm', localSearchValue);
            onSearchChange('metgNm', '');
        }
        onSubmit();
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={dropdownItems.sortCount}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.SORT_COUNT}
                    currentValue={dropdownItems.sortCount}
                    onChangeValue={handleSortCountChange}
                />
                <Dropdown
                    label={dropdownItems.sortType}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS.SORT_TYPE}
                    currentValue={dropdownItems.sortType}
                    onChangeValue={handleSortTypeChange}
                />
                <Dropdown
                    label={dropdownItems.sortOption}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.SORT_OPTION}
                    currentValue={dropdownItems.sortOption}
                    onChangeValue={handleSortOptionChange}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={dropdownItems.type}
                    width="w-[160px]"
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.PERFORMANCE_RECORDS.TYPE}
                    currentValue={dropdownItems.type}
                    onChangeValue={handleTypeChange}
                />
                <Input 
                    name="searchValue" 
                    placeholder="회의명 또는 이름을 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={localSearchValue} 
                    onChange={(e) => setLocalSearchValue(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSearch();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSearch}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
