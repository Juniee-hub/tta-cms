'use client';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';
import Label from '@/components/new_cms/common/form/Label';

import ControlDateRangePicker from '@/components/new_cms/stc/input/ControlDateRangePicker';
import { useState } from 'react';

import Checkbox from '@/components/new_cms/common/form/Checkbox';
import { cn } from '@/lib/utils';

import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import InformationCommunicationSortModal from '@/components/new_cms/stc/modal/InformationCommunicationSortModal';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const labelHandler = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    const TABLE_DATA = [
        [
            {
                title: { width: `w-[210px]`, title: `통계기간` },
                contentClassName: 'w-[361px]',
                content: (
                    <ControlDateRangePicker
                        startDate={searchState.statisticDateRangeStart}
                        setStartDate={(date) => onSearchChange('statisticDateRangeStart', date)}
                        endDate={searchState.statisticDateRangeEnd}
                        setEndDate={(date) => onSearchChange('statisticDateRangeEnd', date)}
                        datePickerClassName="w-[155.5px]"
                    />
                ),
            },
            {
                title: { width: `w-[210px]`, title: `제안초안` },
                contentClassName: 'w-[228px]',
                content: (
                    <>
                        <RadioInput
                            name="proposalDraftRange"
                            defaultValue={searchState.proposalDraftRange}
                            onChange={(value) => onSearchChange('proposalDraftRange', value)}
                            options={[
                                { value: '외부', label: '외부' },
                                { value: '전체', label: '전체' },
                            ]}
                        />
                        <RadioInput
                            name="proposalDraftAllowOverlap"
                            defaultValue={searchState.proposalDraftAllowOverlap}
                            onChange={(value) => onSearchChange('proposalDraftAllowOverlap', value)}
                            options={[
                                { value: '중복제외', label: '중복제외' },
                                { value: '중복', label: '중복' },
                            ]}
                        />
                    </>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `통계기간` },
                contentClassName: 'w-[361px]',
                content: (
                    <>
                        <RadioInput
                            name="statisticDateRange"
                            defaultValue={searchState.statisticDateRange}
                            onChange={(value) => onSearchChange('statisticDateRange', value)}
                            options={[
                                { value: '정보통신단체표준', label: '정보통신단체표준' },
                                { value: '정보통신국가표준', label: '전정보통신국가표준체' },
                            ]}
                        />
                        <Button variant="navy" width="w-[120px]">
                            통계데이터 생성
                        </Button>
                    </>
                ),
            },
        ],
        [
            {
                title: { width: `w-[210px]`, title: `통계종류` },
                contentClassName: 'w-[361px]',
                content: (
                    <>
                        <RadioInput
                            name="statisticSort"
                            defaultValue={searchState.statisticSort}
                            onChange={(value) => onSearchChange('statisticSort', value)}
                            options={[
                                { value: '표준다운로드현황', label: '표준다운로드현황' },
                                { value: '표준설문응답현황', label: '표준설문응답현황' },
                            ]}
                        />
                    </>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `통계기간` },
                contentClassName: 'w-[799px]',
                content: (
                    <div className="flex w-full items-center justify-between">
                        <RadioInput
                            name="statisticDateRangeSort"
                            defaultValue={searchState.statisticDateRangeSort}
                            onChange={(value) => onSearchChange('statisticDateRangeSort', value)}
                            options={[
                                { value: '분류체계별', label: '분류체계별' },
                                { value: '분류코드별', label: '분류코드별' },
                                { value: '전체', label: '전체' },
                            ]}
                        />
                        <Button variant="navy" width="w-[120px]">
                            통계데이터 생성
                        </Button>
                    </div>
                ),
            },
        ],
    ];

    const SearchOptions = () => {
        return <TitleLeftTable data={TABLE_DATA} variant="gray" />;
    };

    const ViewOptions = () => {
        const styles = {
            ctn: `mt-[20px] flex justify-between items-center self-stretch h-[44px] bg-[#f4f5f6] px-5 py-2.5`,
            title: `font-bold text-[15px]  text-center text-[#1e2124]`,
            rightCtn: `flex items-center gap-5`,
            label: `font-normal text-[15px] text-[#131416]`,
            checkBoxCtn: `flex items-center gap-3`,
        };
        return (
            <div className={cn(styles.ctn)}>
                <p className={cn(styles.title)}>
                    정보통신단체표준 - {searchState.statisticSort}[{searchState.statisticDateRange}]
                </p>
                <div className={cn(styles.rightCtn)}>
                    <div className={cn(styles.checkBoxCtn)}>
                        <Label text="통계기간만 :" />
                        <Checkbox isChecked={false} setIsChecked={(value) => onSearchChange('onlyStatisticRange', value)} />
                    </div>
                    <div className={cn(styles.checkBoxCtn)}>
                        <Label text="제/개정 :" />
                        <RadioInput
                            options={[
                                { value: '전체', label: '전체' },
                                { value: '제정', label: '제정' },
                                { value: '개정', label: '개정' },
                            ]}
                            name="revised"
                            defaultValue={searchState.revised}
                            onChange={(value) => onSearchChange('revised', value)}
                        />
                    </div>
                </div>
            </div>
        );
    };

    const Buttons = () => {
        function handleAllStandardsNow() {}
        const handleSaveExcel = () => {
            //TODO: 엑셀 저장 기능 추가
        };

        return (
            <div className=" mb-[15px] mt-[24px] flex w-full items-center justify-end gap-[10px]">
                {searchState.statisticSort === '표준다운로드현황' && (
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={handleAllStandardsNow}>
                        전체표준현황
                    </Button>
                )}

                <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={handleSaveExcel}>
                    엑셀 저장
                </Button>
            </div>
        );
    };

    return (
        <>
            <section>
                <SearchOptions />
                <ViewOptions />
                <Buttons />
            </section>
            {isModalOpen && <InformationCommunicationSortModal onClose={setIsModalOpen} />}
        </>
    );
};

export default SearchSection;
