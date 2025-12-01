import { useState, useEffect } from 'react';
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
    fieldType: string;
    targetStandardizationOrg: string;
    mentoringType: string;
    searchType: string;
};

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    // searchCond에서 검색 타입 역매핑
    const getSearchTypeFromCond = (cond?: string) => {
        if (!cond || cond === 'NULL' || cond === '') return '전체';
        const map: Record<string, string> = {
            'NM': '이름',
            'ACTAREA': '대분류',
            'DET_AREA': '소분류',
        };
        return map[cond] || '전체';
    };

    const [dropdownItems, setDropdownItems] = useState<DropdownItemType>({
        sortCount: `${searchState.size || 10}개`,
        sortType: searchState.orderColumn === 'NM' ? '이름' : '등록일시',
        sortOption: searchState.orderDirection === 'ASC' ? '오름차순' : '내림차순',
        fieldType: '선택',
        targetStandardizationOrg: '선택',
        mentoringType: '선택',
        searchType: getSearchTypeFromCond(searchState.searchCond),
    });

    // searchState 변경 시 드롭다운 상태 동기화
    useEffect(() => {
        setDropdownItems((prev) => ({
            ...prev,
            sortCount: `${searchState.size || 10}개`,
            sortType: searchState.orderColumn === 'NM' ? '이름' : '등록일시',
            sortOption: searchState.orderDirection === 'ASC' ? '오름차순' : '내림차순',
            searchType: getSearchTypeFromCond(searchState.searchCond),
        }));
    }, [searchState.size, searchState.orderColumn, searchState.orderDirection, searchState.searchCond]);

    // 검색어는 searchState에서 직접 사용
    const searchText = searchState.searchText || '';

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
            '등록일시': 'REG_DD',
            '이름': 'NM',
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
        if (value === '선택') {
            onSearchChange('searchGrp', '');
            onSearchChange('searchCd', '');
        } else {
            // searchGrp 설정 (지원분야는 코드 그룹 27)
            onSearchChange('searchGrp', '27');
            // 실제 코드값은 드롭다운 데이터에서 매핑 필요
            // TODO: MENTORING.APPLY.FIELD_TYPE 데이터 구조 확인 후 매핑
        }
    };

    const handleTargetStndOrgChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, targetStandardizationOrg: value }));
        if (value === '선택') {
            onSearchChange('searchStndOrg', '');
        } else {
            // TODO: 표준화 기구 코드 매핑 필요
            onSearchChange('searchStndOrg', value);
        }
    };

    const handleMentoringTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, mentoringType: value }));
        if (value === '선택') {
            onSearchChange('searchGrp', '');
            onSearchChange('searchCd', '');
        } else {
            // searchGrp 설정 (멘토링 구분은 코드 그룹 26)
            onSearchChange('searchGrp', '26');
            // TODO: MENTORING.APPLY.MENTORING_TYPE 데이터 구조 확인 후 매핑
        }
    };

    const handleSearchTypeChange = (value: string) => {
        setDropdownItems((prev) => ({ ...prev, searchType: value }));
        // API 스펙: NULL이 전체검색이지만, 파라미터에서 제외하면 전체검색으로 처리
        const searchCondMap: { [key: string]: string } = {
            '전체': 'NULL', // NULL은 전체검색으로 처리 (파라미터에서 제외)
            '이름': 'NM',
            '대분류': 'ACTAREA',
            '소분류': 'DET_AREA',
        };
        onSearchChange('searchCond', searchCondMap[value] || 'NULL');
    };

    const handleSearchTextChange = (value: string) => {
        onSearchChange('searchText', value);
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
                    items={MENTORING.APPLY.SEARCH_TYPE || ['전체', '이름', '대분류', '소분류']}
                    currentValue={dropdownItems.searchType}
                    onChangeValue={handleSearchTypeChange}
                />
                <Dropdown
                    label={dropdownItems.fieldType === '선택' ? '지원분야' : dropdownItems.fieldType}
                    width="w-[200px]"
                    items={['선택', ...MENTORING.APPLY.FIELD_TYPE]}
                    currentValue={dropdownItems.fieldType}
                    onChangeValue={handleFieldTypeChange}
                />
                <Dropdown
                    label={dropdownItems.targetStandardizationOrg === '선택' ? '목표 표준화 기구' : dropdownItems.targetStandardizationOrg}
                    width="w-[200px]"
                    items={['선택', ...MENTORING.APPLY.TARGET_STANDARDIZATION_ORG]}
                    currentValue={dropdownItems.targetStandardizationOrg}
                    onChangeValue={handleTargetStndOrgChange}
                />
                <Dropdown
                    label={dropdownItems.mentoringType === '선택' ? '멘토링 구분' : dropdownItems.mentoringType}
                    width="w-[200px]"
                    items={['선택', ...MENTORING.APPLY.MENTORING_TYPE]}
                    currentValue={dropdownItems.mentoringType}
                    onChangeValue={handleMentoringTypeChange}
                />
                <Input
                    name="searchValue"
                    placeholder="검색어를 입력해주세요."
                    className="flex-[1_0_0]"
                    value={searchText}
                    onChange={(e) => handleSearchTextChange(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            onSubmit();
                        }
                    }}
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
