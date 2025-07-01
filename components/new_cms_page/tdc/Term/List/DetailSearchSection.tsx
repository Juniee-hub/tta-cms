// TODO: dropdwon item 최신화시 안에 내용물 변경 필요

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Input from '@/components/ui/new-cms/Input';
import { TECH_DOCUMENT } from '@/lib/data/3gpp/dropdown';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const DetailSearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[60px] content-center">{title}</h3>;
    };

    const Divider = () => {
        return <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;
    };

    return (
        <>
            <section className="mb-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="대분류" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Divider />
                    <Label title="소분류" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Divider />
                    <Label title="정렬" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                </div>

                <div className="flex flex-[1_0_0] items-center">
                    <Label title="비고" />
                    <Input name="content" className="w-[400px]" placeholder="비고 내용을 입력하세요." />
                    <Divider />
                    <Label title="신규공지" />
                    <CheckBox id="history" onChange={() => {}} content="" />
                    <Divider />
                    <Label title="위원" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Input name="searchValue" className="w-[400px]" placeholder="검색어를 입력하세요." />
                </div>

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Label title="이미지" />
                    <Dropdown
                        label={labelHandler('선택', searchState.mainCategory)}
                        items={TECH_DOCUMENT.WORKING}
                        currentValue={searchState.mainCategory}
                        onChangeValue={(value) => onSearchChange('mainCategory', value)}
                        width="w-[258px]"
                    />
                    <Divider />
                    <Label title="출처" />
                    <Input name="sourceContent" className="w-[400px]" placeholder="출처 내용을 입력하세요." />
                    <Divider />
                    <Label title="용어심의" />
                    <Input name="termContent" className="w-[400px]" placeholder="용어심의 내용을 입력하세요." />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default DetailSearchSection;
