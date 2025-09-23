import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';

const CLASSIFICATION_DROPDOWN_ITEMS = ['정회원사', '협력회원사', '준회원사', '특별위원', '기타'];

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
                            label={labelHandler('선택', searchState.classification)}
                            items={CLASSIFICATION_DROPDOWN_ITEMS}
                            currentValue={searchState.classification}
                            onChangeValue={(value) => onSearchChange('classification', value)}
                            className="min-w-[250px]"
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
