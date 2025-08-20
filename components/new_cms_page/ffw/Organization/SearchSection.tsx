'use client';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { COUNT_DROPDOWN_ITEMS } from '@/lib/data/ffw/dropdown';
import { SearchType } from '.';

interface Props {
    searchState: SearchType; // ✅ 이제 draft가 들어옴
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    // ✅ IME(한글 입력) 중 Enter 오작동 방지
    const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
        const native = e.nativeEvent as any;
        if (native.isComposing) return; // 한글 조합 중이면 무시
        if (e.key === 'Enter') {
            e.preventDefault();
            onSubmit();
        }
    };

    const handleFormSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        onSubmit();
    };

    return (
        <section className="mt-5 flex flex-[1_0_0] items-center justify-center gap-3 bg-[#ECF2FE] p-[16px_20px]">
            <form onSubmit={handleFormSubmit} className="flex h-11 items-center justify-center gap-[10px]">
                <div className="flex h-11 w-[866px] items-center gap-[10px]">
                    <input
                        type="text"
                        placeholder="검색어를 입력하세요."
                        className="flex w-[600px] items-start self-stretch rounded-[5px] border border-[#CDD1D9] bg-white p-[10.5px_20px] text-[15px] font-medium text-[#8A949E] focus:outline-none focus:ring-0"
                        value={searchState.searchValue}
                        onChange={(e) => onSearchChange('searchValue', e.target.value)} // ✅ draft만 변경
                        onKeyDown={handleKeyDown} // ✅ Enter 시에만 제출
                    />
                    <Dropdown
                        label={labelHandler('10', searchState.count)}
                        items={COUNT_DROPDOWN_ITEMS}
                        currentValue={searchState.count}
                        onChangeValue={(value) => onSearchChange('count', value)} // ✅ draft만 변경
                    />
                    <button type="submit" className="flex items-center self-stretch rounded-[5px] bg-[#052561] px-[30px] text-[15px] font-bold text-white">
                        검색
                    </button>
                </div>
            </form>
        </section>
    );
};

export default SearchSection;
