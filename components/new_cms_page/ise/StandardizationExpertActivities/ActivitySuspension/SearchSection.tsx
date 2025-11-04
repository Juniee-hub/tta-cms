import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { STANDARDIZATION_EXPERT_ACTIVITIES } from '@/lib/data/ise/dropdown';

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
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortType: '등록일',
        sortOption: '내림차순',
        type: '성명',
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
            '등록일': 'REG_DD',
        };
        onSearchChange('orderBy', orderByMap[value] || 'REG_DD');
    };

    const handleSortOptionChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, sortOption: value }));
        const orderDirMap: { [key: string]: 'ASC' | 'DESC' } = {
            '오름차순': 'ASC',
            '내림차순': 'DESC',
        };
        onSearchChange('orderDir', orderDirMap[value] || 'DESC');
    };

    const handleSearch = () => {
        // 검색 타입에 따라 적절한 필드에 검색어 설정
        if (dropdownItems.type === '성명') {
            onSearchChange('nm', localSearchValue);
            onSearchChange('unit', '');
        } else if (dropdownItems.type === '소속') {
            onSearchChange('unit', localSearchValue);
            onSearchChange('nm', '');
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
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION.SORT_TYPE}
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
                    items={STANDARDIZATION_EXPERT_ACTIVITIES.ACTIVITY_SUSPENSION.TYPE}
                    currentValue={dropdownItems.type}
                    onChangeValue={(value) => setDropdownItems((prev) => ({ ...prev, type: value }))}
                />
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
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
