import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const COUNT_DROPDOWN_ITEMS_CONDITION_1 = ['전체 회원사', '일부 회원사'];
const COUNT_DROPDOWN_ITEMS_CONDITION_2 = ['2025년', '2024년', '2023년', '2022년'];

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const router = useRouter();
    const pathname = usePathname();

    console.log(searchState);

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const handleSearch = (value?: string) => {
        const params = new URLSearchParams();
        params.set('filter', value ?? searchState.range); // value가 없으면 현재 state 사용
        router.push(`${pathname}?${params.toString()}`);
        onSubmit();
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <div className="flex  w-[1100px] flex-col  gap-[10px]">
                <div className="flex h-11  items-center  gap-[20px]">
                    <label className="w-[69px] text-[15px] font-bold leading-[10%] text-[#222222]" htmlFor="search-condition">
                        검색조건
                    </label>

                    <div className="flex h-[44px] w-[346px] items-center gap-2.5">
                        <Dropdown
                            label={labelHandler('전체', searchState.range)}
                            items={COUNT_DROPDOWN_ITEMS_CONDITION_1}
                            currentValue={searchState.range}
                            onChangeValue={(value) => {
                                onSearchChange('range', value);
                                handleSearch(value);
                            }}
                        />

                        <button onClick={() => handleSearch()} className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                            검색
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SearchSection;
