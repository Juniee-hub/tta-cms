import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const CATE_DROPDOWN_ITEMS = [
    '(사)한국건물에너지기술원(1937)',
    '(사)한국공공안정통신협회(2107)',
    '(사)한국무선인터넷산업연합회(1580)',
    '(사)한국무선인터넷솔루션협회(1833)',
    '(사)한국선급(1993)',
    '(사)한국선박전자산업진흥협회(1974)',
    '(사)한국에너지융합협회(2259)',
    '(사)한국정보통신진흥협회(1656)',
    '(사)한국통신학회(1174)',
    '(사)한국티커머스협회(1978)',
    '(유)리치텍코리아(2188)',
];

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
                            label={labelHandler('사업참가자', searchState.cate)}
                            items={CATE_DROPDOWN_ITEMS}
                            currentValue={searchState.cate}
                            onChangeValue={(value) => onSearchChange('cate', value)}
                            className="w-[400px] min-w-[400px]"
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
