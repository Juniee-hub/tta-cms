import { useState, useEffect } from 'react';
import Input from '@/components/ui/new-cms/Input';
import Button from '@/components/ui/new-cms/Button';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import { GD } from '@/lib/data/iso/dropdown';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: string) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    // 검색 구분 옵션
    const searchTypeOptions = [
        { value: '0', label: '전체' },
        { value: '1', label: 'ID' },
        { value: '2', label: '이름' },
        { value: '3', label: '소속' },
    ];

    // 회원구분 옵션
    const memberTypeOptions = [
        { value: '', label: '전체' },
        { value: 'U', label: '일반회원' },
        { value: 'A', label: '관리자' },
    ];

    // 위원회 구분 옵션
    const committeeTypeOptions = [
        { value: '', label: '전체' },
        { value: 'JTC1', label: 'JTC1' },
        { value: 'ISO', label: 'ISO' },
        { value: 'IEC', label: 'IEC' },
    ];

    // 상태 옵션
    const statusOptions = [
        { value: '', label: '전체' },
        { value: 'Y', label: '활성' },
        { value: 'N', label: '비활성' },
    ];

    return (
        <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
            <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                <Dropdown
                    label="검색 구분"
                    width="w-[200px]"
                    items={searchTypeOptions.map(item => item.label)}
                    currentValue={searchTypeOptions.find(item => item.value === searchState.searchValue1)?.label || '전체'}
                    onChangeValue={(value) => {
                        const option = searchTypeOptions.find(item => item.label === value);
                        onSearchChange('searchValue1', option?.value || '0');
                    }}
                />
                <Dropdown
                    label="회원구분"
                    width="w-[200px]"
                    items={memberTypeOptions.map(item => item.label)}
                    currentValue={memberTypeOptions.find(item => item.value === searchState.searchValue2)?.label || '전체'}
                    onChangeValue={(value) => {
                        const option = memberTypeOptions.find(item => item.label === value);
                        onSearchChange('searchValue2', option?.value || '');
                    }}
                />
                <Dropdown
                    label="위원회 구분"
                    width="w-[200px]"
                    items={committeeTypeOptions.map(item => item.label)}
                    currentValue={committeeTypeOptions.find(item => item.value === searchState.searchValue3)?.label || '전체'}
                    onChangeValue={(value) => {
                        const option = committeeTypeOptions.find(item => item.label === value);
                        onSearchChange('searchValue3', option?.value || '');
                    }}
                />
                <Dropdown
                    label="상태"
                    width="w-[200px]"
                    items={statusOptions.map(item => item.label)}
                    currentValue={statusOptions.find(item => item.value === searchState.searchValue6)?.label || '전체'}
                    onChangeValue={(value) => {
                        const option = statusOptions.find(item => item.label === value);
                        onSearchChange('searchValue6', option?.value || '');
                    }}
                />
            </div>

            <div className="w-full border-t bg-[#CDD1D0]" />

            <div className="flex w-full gap-[10px] *:h-11">
                <Input 
                    name="searchValue4" 
                    placeholder="위원회 Ref" 
                    className="w-[200px]" 
                    value={searchState.searchValue4} 
                    onChange={(e) => onSearchChange('searchValue4', e.target.value)} 
                />
                <Input 
                    name="searchValue5" 
                    placeholder="WG Ref" 
                    className="w-[200px]" 
                    value={searchState.searchValue5} 
                    onChange={(e) => onSearchChange('searchValue5', e.target.value)} 
                />
                <Input 
                    name="searchValue8" 
                    placeholder="등록일 시작 (YYYY-MM-DD)" 
                    className="w-[250px]" 
                    value={searchState.searchValue8} 
                    onChange={(e) => onSearchChange('searchValue8', e.target.value)} 
                />
                <Input 
                    name="searchValue7" 
                    placeholder="등록일 종료 (YYYY-MM-DD)" 
                    className="w-[250px]" 
                    value={searchState.searchValue7} 
                    onChange={(e) => onSearchChange('searchValue7', e.target.value)} 
                />
            </div>

            <div className="flex w-full gap-[10px] *:h-11">
                <Input 
                    name="searchValue" 
                    placeholder="검색어를 입력하세요." 
                    className="flex-[1_0_0]" 
                    value={searchState.searchValue} 
                    onChange={(e) => onSearchChange('searchValue', e.target.value)} 
                />
                <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        </section>
    );
};

export default SearchSection;
