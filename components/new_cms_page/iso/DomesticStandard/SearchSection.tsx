import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import InputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import { SearchType, DateType } from '.';
import { DOMESTIC_STANDARD } from '@/lib/data/iso/dropdown';
import { useState } from 'react';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onDateChange: (key: keyof DateType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onDateChange, onSubmit }: Props) => {
    const [searchKeyword, setSearchKeyword] = useState(searchState.searchKeyword);

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== '전체' ? currentValue : label}`;
    };

    const Label = ({ title }: { title: string }) => {
        return <h3 className="h-11 w-[52px] content-center">{title}</h3>;
    };

    const ColumnDivider = () => {
        return <div className="mx-[10px] h-10 w-[1px] bg-[#D9D9D9]" />;
    };

    const RowDivider = () => {
        return <div className="w-full border-t bg-[#CDD1D0]" />;
    };

    const handleSubmit = () => {
        onSearchChange('searchKeyword', searchKeyword);
        onSubmit();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSubmit();
        }
    };

    // 검색 대상 구분 옵션 (0=전체, 1=표준번호, 2=표준명)
    const searchTypeOptions = [
        { label: '전체', value: '0' },
        { label: '표준번호', value: '1' },
        { label: '표준명', value: '2' },
    ];

    return (
        <>
            <section className="mt-5 flex flex-col gap-2 bg-[#ECF2FE] p-[16px_34px] text-[15px] font-bold *:gap-[10px]">
                <div className="flex flex-[1_0_0] items-center ">
                    <Label title="검색조건" />
                    <Dropdown
                        label={labelHandler('위원회 구분', searchState.committeeType)}
                        items={DOMESTIC_STANDARD.COMMITTEE_TYPE}
                        currentValue={searchState.committeeType}
                        onChangeValue={(value) => onSearchChange('committeeType', value)}
                        width="w-[250px]"
                    />
                    <ColumnDivider />
                    <Dropdown
                        label={labelHandler('전문위원회', searchState.specializedCommitteeType)}
                        items={DOMESTIC_STANDARD.SPECIALIZED_COMMITTEE_TYPE}
                        currentValue={searchState.specializedCommitteeType}
                        onChangeValue={(value) => onSearchChange('specializedCommitteeType', value)}
                        width="w-[250px]"
                    />
                    <ColumnDivider />
                    <Dropdown
                        label={labelHandler('상태', searchState.state)}
                        items={DOMESTIC_STANDARD.STATE}
                        currentValue={searchState.state}
                        onChangeValue={(value) => onSearchChange('state', value)}
                        width="w-[250px]"
                    />
                </div>

                <RowDivider />

                <div className="flex flex-[1_0_0] items-center">
                    <div className="flex items-center gap-[10px]">
                        <Label title="제정일" />
                        <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('enactmentStartDate', value.toString())} />
                        ~
                        <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('enactmentEndDate', value.toString())} />
                        <ColumnDivider />
                        <Label title="개정일" />
                        <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('revisionStartDate', value.toString())} />
                        ~
                        <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('revisionEndDate', value.toString())} />
                        <ColumnDivider />
                        <Label title="확인일" />
                        <InputCalendar name="startDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('verificationStartDate', value.toString())} />
                        ~
                        <InputCalendar name="endDate" width="flex-[1_0_0]" onChange={(value) => onDateChange('verificationEndDate', value.toString())} />
                    </div>
                </div>

                <RowDivider />

                <div className="flex flex-[1_0_0] items-center gap-3">
                    <Dropdown
                        label={searchTypeOptions.find(opt => opt.value === searchState.searchValue1)?.label || '전체'}
                        items={searchTypeOptions}
                        currentValue={searchState.searchValue1}
                        onChangeValue={(value) => onSearchChange('searchValue1', value)}
                        width="w-[150px]"
                    />
                    <Input 
                        name="search" 
                        placeholder="검색어를 입력하세요." 
                        className="flex-[1_0_0]" 
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        onKeyPress={handleKeyPress}
                    />
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSubmit}>
                        검색
                    </Button>
                </div>
            </section>
        </>
    );
};

export default SearchSection;
