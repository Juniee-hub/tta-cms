import { useState } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { MENTORING } from '@/lib/data/ise/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string | number) => void;
    onSubmit: () => void;
}

type DropdownItemType = {
    sortCount: string;
    sortType: string;
    sortOption: string;
    searchType: string;
    fieldType: string;
    targetStandardizationOrg: string;
    mentoringType: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: '10개',
        sortType: '성명', // REG_DD 대신 NM 사용 (백엔드 SQL 에러 회피)
        sortOption: '내림차순',
        searchType: '성명',
        fieldType: '선택',
        targetStandardizationOrg: '선택',
        mentoringType: '선택',
    });

    const [localSearchValue, setLocalSearchValue] = useState('');

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '선택' ? currentValue : label}`;
    };

    // 드롭다운 변경 핸들러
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
        const orderColumnMap: { [key: string]: string } = {
            '성명': 'NM',
            '등록일': 'REG_DD',
        };
        onSearchChange('orderColumn', orderColumnMap[value] || 'REG_DD');
    };

    const handleSortOptionChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, sortOption: value }));
        const orderDirMap: { [key: string]: 'ASC' | 'DESC' } = {
            '오름차순': 'ASC',
            '내림차순': 'DESC',
        };
        onSearchChange('orderDirection', orderDirMap[value] || 'DESC');
    };

    const handleFieldTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, fieldType: value }));
        // searchGrp 설정 (지원분야는 코드 그룹 27)
        onSearchChange('searchGrp', '27');
        // 실제 코드값은 드롭다운 데이터에서 매핑 필요
        // TODO: MENTORING.APPLY.FIELD_TYPE 데이터 구조 확인 후 매핑
    };

    const handleTargetStndOrgChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, targetStandardizationOrg: value }));
        // TODO: 표준화 기구 코드 매핑 필요
        onSearchChange('searchStndOrg', value);
    };

    const handleMentoringTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, mentoringType: value }));
        // searchGrp 설정 (멘토링 구분은 코드 그룹 26)
        onSearchChange('searchGrp', '26');
        // TODO: MENTORING.APPLY.MENTORING_TYPE 데이터 구조 확인 후 매핑
    };

    const handleSearchTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, searchType: value }));
        const searchCondMap: { [key: string]: string } = {
            '성명': 'NM',
            '세부분야': 'DET_AREA',
            '대분류': 'ACTAREA',
            '전체': '',
        };
        onSearchChange('searchCond', searchCondMap[value] || 'NM');
    };

    const handleSearch = () => {
        onSearchChange('searchText', localSearchValue);
        onSubmit();
    };

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">정렬</h3>
                <Dropdown
                    label={dropdownItems.sortCount}
                    width="w-[160px]"
                    items={MENTORING.SORT_COUNT}
                    currentValue={dropdownItems.sortCount}
                    onChangeValue={handleSortCountChange}
                />
                <Dropdown
                    label={dropdownItems.sortType}
                    width="w-[160px]"
                    items={MENTORING.APPLY.SORT_TYPE}
                    currentValue={dropdownItems.sortType}
                    onChangeValue={handleSortTypeChange}
                />
                <Dropdown
                    label={dropdownItems.sortOption}
                    width="w-[160px]"
                    items={MENTORING.SORT_OPTION}
                    currentValue={dropdownItems.sortOption}
                    onChangeValue={handleSortOptionChange}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색</h3>
                <Dropdown
                    label={dropdownItems.searchType}
                    width="w-[160px]"
                    items={['성명', '세부분야', '대분류', '전체']}
                    currentValue={dropdownItems.searchType}
                    onChangeValue={handleSearchTypeChange}
                />
                <Dropdown
                    label={labelHandler('지원분야', dropdownItems.fieldType)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.FIELD_TYPE}
                    currentValue={dropdownItems.fieldType}
                    onChangeValue={handleFieldTypeChange}
                />
                <Dropdown
                    label={labelHandler('목표 표준화 기구', dropdownItems.targetStandardizationOrg)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.TARGET_STANDARDIZATION_ORG}
                    currentValue={dropdownItems.targetStandardizationOrg}
                    onChangeValue={handleTargetStndOrgChange}
                />
                <Dropdown
                    label={labelHandler('멘토링 구분', dropdownItems.mentoringType)}
                    width="w-[200px]"
                    items={MENTORING.APPLY.MENTORING_TYPE}
                    currentValue={dropdownItems.mentoringType}
                    onChangeValue={handleMentoringTypeChange}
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
