import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Label from '@/components/new_cms/common/form/Label';
import Input from '@/components/ui/new-cms/Input';

const ORG_DROPDOWN_ITEMS = [
    '표준총회(TA)',
    '운영위원회(CC)',
    '프로젝트조정위원회(PCG)',
    '전략계획위원회(SPC.)',
    'IPR 전문위원회(WGSPC3)',
    '작업방법 전문위원회(WGSPC5)',
    `정보통신용어표준화위원회\n(WORDSTD)`,
    '통신망 기술위원회(TC2)',
    '광전송 프로젝트그룹(PG201)',
    '전달망 트래픽 볼륨 예측(WG2017)',
    `스마트홈 프로젝트그룹(PG214)`,
    `통신설비 프로젝트그룹(PG216)`,
    `이더넷 프로젝트 그룹(PG218)`,
    `네트워크/서비스품질\n프로젝트그룹(PG221)`,
    `통신망응용 프로젝트그룹(PG224)`,
    `양자통신 프로젝트그룹(PG225)`,
    `ICT 융합 기술위원회(TC4)`,
    `공간정보 프로젝트 그룹(PG409)`,
    `지능형 로봇 프로젝트그룹(PG413)`,
    `지능형 디바이스\n프로젝트그룹(PG415)`,
    `지능형 반도체 프로젝트 그룹(PG417)`,
    `스마트헬스 프로젝트 그룹(PG419)`,
    `공공정보서비스 프로젝트그룹\n(PG423)`,
    `스마트 에너지/환경 프로젝트그룹\n(PG424)`,
    `가시광 융합통신 프로젝트그룹\n(PG425)`,
    `스마트 농축수산 프로젝트그룹\n(PG426)`,
    `스마트 수산양식 프레임워크\n(WG4261)`,
    `지능형 CCTV 프로젝트그룹(PG427)`,
    `드론시스템 프로젝트그룹(PG428)`,
];

function handleMakeYeardDropDownItems() {
    let arr: number[] = [];
    for (let i = 1940; i <= 2025; i++) {
        arr.push(i);
    }
    arr.sort((a, b) => b - a);
    let items = arr.map((item) => item + `년도 회의`);
    return items;
}

const YEAR_DROPDOWN_ITEMS = handleMakeYeardDropDownItems();

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <div className="flex items-center gap-2.5">
                        <Label text="담당위원회" width="w-[65px]" className="whitespace-nowrap font-bold" />
                        <Dropdown
                            label={labelHandler('위원회선택', searchState.org)}
                            items={ORG_DROPDOWN_ITEMS}
                            currentValue={searchState.org}
                            onChangeValue={(value) => onSearchChange('org', value)}
                            className="h-[44px] min-w-[250px] max-w-[250px]"
                        />
                    </div>

                    <span className="h-[34px] w-[1px] bg-[#d9d9d9]"></span>
                    <div className="flex items-center gap-2.5">
                        <Label text="해당년도" width="w-[60px]" className="whitespace-nowrap font-bold" />

                        <Dropdown
                            label={labelHandler('선택', searchState.year)}
                            items={YEAR_DROPDOWN_ITEMS}
                            currentValue={searchState.year}
                            onChangeValue={(value) => onSearchChange('year', value)}
                            className="h-[44px] min-w-[250px] max-w-[250px]"
                        />
                    </div>
                    <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                        검색
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
