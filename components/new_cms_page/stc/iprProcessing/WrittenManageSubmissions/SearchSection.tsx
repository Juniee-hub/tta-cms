import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const IS_SUBMISSION_DROPDOWN_ITEMS = ['전체', '미제출', '제출'];
const DROPDOWN_ITEMS = ['전체', '관련 번호', '관련 표준명', '지식재산권자', '건 수', '제출일'];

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
                    <div className="flex h-[44px] items-center gap-2.5">
                        <Dropdown
                            label={labelHandler('전체', searchState.isSubmission)}
                            items={IS_SUBMISSION_DROPDOWN_ITEMS}
                            currentValue={searchState.isSubmission}
                            onChangeValue={(value) => onSearchChange('isSubmission', value)}
                            className="min-w-[250px]"
                        />
                        <Dropdown
                            label={labelHandler('전체', searchState.cate)}
                            items={DROPDOWN_ITEMS}
                            currentValue={searchState.cate}
                            onChangeValue={(value) => onSearchChange('cate', value)}
                            className="min-w-[250px]"
                        />
                        <input
                            type="text"
                            placeholder="검색어를 입력해주세요."
                            className="flex w-[509px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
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
