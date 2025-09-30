import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';

const ORG_DROPDOWN_ITEMS = [
    '기술위원회',

    '프로젝트조정위원회(PCG)',
    '전략계획위원회(SPC.)',

    '정보통신용어표준화위원회\n(WORDSTD)',
    '통신망 기술위원회(TC2)',

    'ICT 융합 기술위원회(TC4)',
    '정보보호 기술위원회(TC5)',
    '소프트웨어/콘텐츠 기술위원회(TC6)',
    '방송 기술위원회(TC8)',
    '전파/무선통신 기술위원회(TC9)',
    '지능정보기반 기술위원회(TC010)',
    '이동통신 기술위원회(TC011)',
];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== `` ? currentValue : label}`;
    };

    return (
        <SearchContainer>
            <SearchInnerContainer>
                <Dropdown
                    label={onChangeDropdownLabel('기술위원회', searchState.org)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={searchState.org}
                    onChangeValue={(value) => onSearchChange('org', value)}
                    className="min-w-[250px]"
                />
                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
