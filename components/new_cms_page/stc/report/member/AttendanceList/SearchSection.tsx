import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchContainer, SearchInnerContainer } from '@/components/new_cms/stc/container';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';

const RANGE_DROPDOWN_ITEMS = ['일반', '계좌'];
const ORG_DROPDOWN_ITEMS = [
    '표준총회(TA)',
    '운영위원회(CC)',
    '프로젝트조정위원회(PCG)',
    '전략계획위원회(SPC.)',
    'IPR 전문위원회(WGSPC3)',
    '작업방법 전문위원회(WGSPC5)',
    '정보통신용어표준화위원회\n(WORDSTD)',
    '통신망 기술위원회(TC2)',
    '광전송 프로젝트그룹(PG201)',
    '전달망 트래픽 볼륨 예측(WG2017)',
    '스마트홈 프로젝트그룹(PG214)',
    '통신설비 프로젝트그룹(PG216)',
    '이더넷 프로젝트 그룹(PG218)',
    '네트워크/서비스품질 프로젝트그룹\n(PG221)',
    '통신망응용 프로젝트그룹(PG224)',
    '양자통신 프로젝트그룹(PG225)',
    'ICT 융합 기술위원회(TC4)',
    '공간정보 프로젝트 그룹(PG409)',
    '지능형 로봇 프로젝트그룹(PG413)',
    '지능형 디바이스 프로젝트그룹\n(PG415)',
    '지능형 반도체 프로젝트 그룹(PG417)',
    '스마트헬스 프로젝트 그룹(PG419)',
    '공공정보서비스 프로젝트그룹\n(PG423)',
    '스마트 에너지/환경 프로젝트그룹\n(PG424)',
    '가시광 융합통신 프로젝트그룹\n(PG425)',
    '스마트 농축수산 프로젝트그룹\n(PG426)',
    '스마트 수산양식 프레임워크\n(WG4261)',
    '지능형 CCTV 프로젝트그룹(PG427)',
    '드론시스템 프로젝트그룹(PG428)',
];
const NUM_DROPDOWN_ITEMS = ['제00차 정기회의(YYYY-MM-DD~YYYY-MM-DD)'];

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
                    label={onChangeDropdownLabel('전체', searchState.range)}
                    items={RANGE_DROPDOWN_ITEMS}
                    currentValue={searchState.range}
                    onChangeValue={(value) => onSearchChange('range', value)}
                    className="min-w-[250px]"
                />
                <Dropdown
                    label={onChangeDropdownLabel('위원회선택', searchState.org)}
                    items={ORG_DROPDOWN_ITEMS}
                    currentValue={searchState.org}
                    onChangeValue={(value) => onSearchChange('org', value)}
                    className="min-w-[250px]"
                />
                <Dropdown
                    label={onChangeDropdownLabel('선택', searchState.num)}
                    items={NUM_DROPDOWN_ITEMS}
                    currentValue={searchState.num}
                    onChangeValue={(value) => onSearchChange('num', value)}
                    className="min-w-[500px]"
                />
                <Button onClick={onSubmit} variant="navy" width="w-[90px]" fontWeight="bold">
                    검색
                </Button>
            </SearchInnerContainer>
        </SearchContainer>
    );
};

export default SearchSection;
