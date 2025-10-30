'use client';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import Label from '@/components/new_cms/common/form/Label';
import Checkbox, { ControlCheckbox } from '@/components/new_cms/common/form/Checkbox';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { RadioInput, ControlDateRangePicker } from '@/components/new_cms/stc/input';
import { TitleLeftTable } from '@/components/new_cms/stc/table';
import { InformationCommunicationSortModal } from '@/components/new_cms/stc/modal';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const TABLE_DATA = [
        [
            {
                title: { width: `w-[210px]`, title: `통계기간` },
                contentClassName: 'w-[361px]',
                content: (
                    <div className={cn('flex items-center justify-center gap-[10px]')}>
                        <FormInputCalendar
                            name="통계기간-시작일"
                            defaultValue={searchState.hiddenStatisticDateRangeStart?.toString()}
                            onChange={(value) => onSearchChange('hiddenStatisticDateRangeStart', value)}
                            width="w-[155.5px]"
                        />
                        <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                        <FormInputCalendar
                            name="통계기간-종료일"
                            defaultValue={searchState.hiddenStatisticDateRangeEnd?.toString()}
                            onChange={(value) => onSearchChange('hiddenStatisticDateRangeEnd', value)}
                            width="w-[155.5px]"
                        />
                    </div>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `제안초안` },
                contentClassName: 'w-[228px]',
                content: (
                    <>
                        <RadioInput
                            name="hiddenProposalDraftRange"
                            defaultValue={searchState.hiddenProposalDraftRange}
                            onChange={(value) => onSearchChange('hiddenProposalDraftRange', value)}
                            options={[
                                { value: '외부', label: '외부' },
                                { value: '전체', label: '전체' },
                            ]}
                            optionClassName="w-[86px]"
                        />
                        <RadioInput
                            name="hiddenProposalDraftAllowOverlap"
                            defaultValue={searchState.hiddenProposalDraftAllowOverlap}
                            onChange={(value) => onSearchChange('hiddenProposalDraftAllowOverlap', value)}
                            options={[
                                { value: '중복제외', label: '중복제외' },
                                { value: '중복', label: '중복' },
                            ]}
                            optionClassName="w-[86px]"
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
                            name="hiddenStatisticDateRange"
                            defaultValue={searchState.hiddenStatisticDateRange}
                            onChange={(value) => onSearchChange('hiddenStatisticDateRange', value)}
                            options={[
                                { value: '정보통신단체표준', label: '정보통신단체표준' },
                                { value: '정보통신국가표준', label: '정보통신국가표준' },
                            ]}
                        />
                        <Button variant="navy" width="w-[120px]" fontWeight="bold">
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
                                { value: '통계구분(분류체계별)', label: '분류체계별' },
                                { value: '통계구분(분류코드별)', label: '분류코드별' },
                                { value: '통계구분(전체)', label: '전체' },
                            ]}
                        />
                        <Button variant="navy" width="w-[120px]" fontWeight="bold">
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
                    정보통신단체표준 - {searchState.statisticSort}[{searchState.hiddenStatisticDateRange}]
                </p>
                <div className={cn(styles.rightCtn)}>
                    <div className={cn(styles.checkBoxCtn)}>
                        <Label text="통계기간만 :" onClick={() => onSearchChange('hiddenOnlyStatisticRange', !searchState.hiddenOnlyStatisticRange)} />
                        <ControlCheckbox isChecked={searchState.hiddenOnlyStatisticRange as boolean} onChange={(value) => onSearchChange('hiddenOnlyStatisticRange', value)} />
                    </div>
                    <div className={cn(styles.checkBoxCtn)}>
                        <Label text="제/개정 :" />
                        <RadioInput
                            options={[
                                { value: '전체', label: '전체' },
                                { value: '제정', label: '제정' },
                                { value: '개정', label: '개정' },
                            ]}
                            name="hiddenRevised"
                            defaultValue={searchState.hiddenRevised}
                            onChange={(value) => onSearchChange('hiddenRevised', value)}
                        />
                    </div>
                </div>
            </div>
        );
    };

    const Buttons = () => {
        function onClickAllStandardsNowButton() {
            //TODO: 전체표준현황 이벤트 추가
        }
        const onClickSaveExcelButton = () => {
            //TODO: 엑셀 저장 기능 추가
        };

        return (
            <div className=" mb-[15px] mt-[24px] flex w-full items-center justify-end gap-[10px]">
                {searchState.statisticSort === '표준다운로드현황' && (
                    <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickAllStandardsNowButton}>
                        전체표준현황
                    </Button>
                )}

                <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={onClickSaveExcelButton}>
                    엑셀 저장
                </Button>
            </div>
        );
    };

    return (
        <>
            <section className="mt-[20px] border-t-[1px] border-t-[#1E2124]">
                <SearchOptions />
                <ViewOptions />
                <Buttons />
            </section>
            {isModalOpen && <InformationCommunicationSortModal onClose={setIsModalOpen} />}
        </>
    );
};

export default SearchSection;
