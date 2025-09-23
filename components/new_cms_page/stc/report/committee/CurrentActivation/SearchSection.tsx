import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import ControlDateRangePicker from '@/components/new_cms/stc/input/ControlDateRangePicker';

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
const GROUP_DROPDOWN_ITEMS = ['프로젝트그룹'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== `` ? currentValue : label}`;
    };

    return (
        <section className="mb-[24px] mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-full flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <div className="flex h-[44px] items-center gap-2.5">
                        <Dropdown
                            label={labelHandler('기술위원회', searchState.org)}
                            items={ORG_DROPDOWN_ITEMS}
                            currentValue={searchState.org}
                            onChangeValue={(value) => onSearchChange('org', value)}
                            className="min-w-[250px]"
                        />
                        <Dropdown
                            label={labelHandler('프로젝트그룹', searchState.group)}
                            items={GROUP_DROPDOWN_ITEMS}
                            currentValue={searchState.group}
                            onChangeValue={(value) => onSearchChange('group', value)}
                            className="min-w-[250px]"
                        />
                        <ControlDateRangePicker
                            datePickerClassName="w-[200px]"
                            startDate={searchState.dateStart}
                            setStartDate={(value) => onSearchChange('dateStart', value)}
                            endDate={searchState.dateEnd}
                            setEndDate={(value) => onSearchChange('dateEnd', value)}
                        />

                        <button className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white" onClick={onSubmit}>
                            검색
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
