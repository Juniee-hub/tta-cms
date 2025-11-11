'use client';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import { RadioInput } from '@/components/new_cms/stc/input';
import Label from '@/components/new_cms/common/form/Label';
import Input from '@/components/ui/new-cms/Input';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import AnimateHeight from 'react-animate-height';
import InformationCommunicationSortModal from '@/components/new_cms/stc/modal/InformationCommunicationSortModal';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
    onReset: () => void;
}



const SearchSection = ({ searchState, onSearchChange, onSubmit, onReset }: Props) => {
    const [isOpen, setIsOpen] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };

    function onChangeIsOpen() {
        setIsOpen(!isOpen);
    }

    function onOpenModal() {
        setIsModalOpen(true);
    }

    const AccorDionTitle = () => {
        const styles = {
            ctn: `mt-5 flex cursor-pointer items-center justify-between self-stretch  border-b-[1px] border-t-[2px] border-b-[#cdd1d0] border-t-[#131416] bg-[#ecf2fe] px-6 py-2.5`,
            titleText: `text-[15px] font-semibold text-[#131416]`,
            buttonCtn: `flex  items-center gap-2.5`,
            buttonText: `text-[15px] font-medium text-[#1e2124]`,
        };
        return (
            <div onClick={onChangeIsOpen} className={cn(styles.ctn)}>
                <p className={cn(styles.titleText)}>TTAS 표준관리</p>
                <div className={cn(styles.buttonCtn)}>
                    <p className={cn(styles.buttonText)}>{isOpen ? '검색창 숨기기' : '검색창 보기'}</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="21" viewBox="0 0 20 21" fill="none">
                        <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M16.444 13.4949C16.7177 13.2486 16.7399 12.8271 16.4936 12.5534L10.4943 5.88673C10.3678 5.74624 10.1877 5.66602 9.99872 5.66601C9.80972 5.66601 9.62961 5.74622 9.50317 5.8867L3.50317 12.5534C3.25687 12.827 3.27905 13.2486 3.55273 13.4949C3.8264 13.7412 4.24793 13.719 4.49423 13.4453L9.99868 7.32927L15.5025 13.4453C15.7488 13.719 16.1703 13.7412 16.444 13.4949Z"
                            fill="#58616A"
                        />
                    </svg>
                </div>
            </div>
        );
    };

    const SearchOptions = () => {
        const styles = {
            flexRowGap10: `flex items-center gap-[10px]`,
            flexRowGap20: `flex items-center gap-[20px]`,
            flexColGap10: `flex flex-col gap-[10px]`,
            flexColGap20: `flex  items-center gap-[20px]`,
            pb: `pb-2.5`,
            borderBottom: ` border-b-[1px] border-b-[#cdd1d0]`,
            borderRight: `border-r-[1px] border-r-[#cdd1d0]`,
            verticalBar: `block h-[34px] min-w-[1px] shrink-0 bg-[#d9d9d9]`,
            horizontalBar: `block h-[1px] w-full shrink-0 self-stretch bg-[#d9d9d9]`,
        };
        return (
            <div className={cn(styles.flexColGap10)}>
                <div className={cn(styles.flexColGap20, styles.pb)}>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="표준종류" className="font-bold" width="min-w-[90px]" />
                        <RadioInput
                            options={[
                                { value: '표준', label: '표준' },
                                { value: '기술보고서', label: '기술보고서' },
                                { value: '기술규격', label: '기술규격' },
                            ]}
                            defaultValue={searchState.standardSort}
                            name={'standardSort'}
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="국문/영문" className="font-bold" width="min-w-[90px]" />
                        <RadioInput
                            options={[
                                { value: '국문', label: '국문' },
                                { value: '영문', label: '영문' },
                            ]}
                            defaultValue={searchState.lang}
                            name={'lang'}
                        />
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="표준번호" className="font-bold" width="min-w-[90px]" />
                        <Input name="표준번호" value={searchState.standardNum} onChange={(e) => onSearchChange('standardNum', e.currentTarget.value)} />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="과제코드" className="font-bold" width="min-w-[90px]" />
                        <Input name="과제코드" value={searchState.subjectCode} onChange={(e) => onSearchChange('subjectCode', e.currentTarget.value)} className="min-w-[387px]" />
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className={cn(styles.flexColGap20, `min-w-[477px]`)}>
                        <Label text="국문표준명" className="font-bold" width="min-w-[90px]" />
                        <Input name="국문표준명" value={searchState.korStandardName} onChange={(e) => onSearchChange('korStandardName', e.currentTarget.value)} />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="제개정 구분" className="font-bold" width="min-w-[90px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.enactmentRevisionClassification)}
                            items={['재정', '개정']}
                            currentValue={searchState.enactmentRevisionClassification}
                            onChangeValue={(value) => onSearchChange('enactmentRevisionClassification', value)}
                            className="h-[44px] min-w-[387px]"
                        />
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="영문표준명" className="font-bold" width="min-w-[90px]" />
                        <Input name="영문표준명" value={searchState.engStandardName} onChange={(e) => onSearchChange('engStandardName', e.currentTarget.value)} />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>{' '}
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="표준개정일" className="font-bold" width="min-w-[90px] whitespace-nowrap" />
                        <div className={cn('flex items-center justify-center gap-[10px]')}>
                            <FormInputCalendar
                                name="표준개정일-시작일"
                                defaultValue={searchState.standardDateRangeStart?.toString()}
                                onChange={(value) => onSearchChange('standardDateRangeStart', value)}
                                width="w-[178.5px]"
                            />
                            <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                            <FormInputCalendar
                                name="표준개정일-종료일"
                                defaultValue={searchState.standardDateRangeEnd?.toString()}
                                onChange={(value) => onSearchChange('standardDateRangeEnd', value)}
                                width="w-[178.5px]"
                            />
                        </div>
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="파일유무" className="font-bold" width="min-w-[90px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.ifFile)}
                            items={['표준파일', '영문파일', '기타파일']}
                            currentValue={searchState.ifFile}
                            onChangeValue={(value) => onSearchChange('ifFile', value)}
                            className="h-[44px] w-[367px]"
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>{' '}
                    <div className={cn(styles.flexColGap20, 'w-[497px]')}>
                        <Label text="폐지구분" className="font-bold" width="min-w-[90px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.isAbolish)}
                            items={['폐지', '폐지아님']}
                            currentValue={searchState.isAbolish}
                            onChangeValue={(value) => onSearchChange('isAbolish', value)}
                            className="h-[44px] min-w-[387px]"
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>{' '}
                    <div className={cn(styles.flexColGap20, 'w-[477px]')}>
                        <Label text="분류코드" className="font-bold" width="min-w-[90px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.sortCode)}
                            items={[
                                '통신망응용서비스분야',
                                '공통기반기술분야',
                                '전산망기술분야',
                                'S/W분야',
                                '정보보호분야',
                                '전파통신기술분야',
                                '방송기술분야',
                                '무선단말분야',
                                'IMT-2000분야',
                                '통신망분야',
                                '전송기술분야',
                                '선로기술분야',
                                '단말기술분야',
                                '전기통신기반분야',
                            ]}
                            currentValue={searchState.sortCode}
                            onChangeValue={(value) => onSearchChange('sortCode', value)}
                            className="h-[44px] w-[391]"
                        />
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className="flex  items-center gap-[20px]">
                        <Label text="KCS 표준 여부" className="font-bold" width="min-w-[90px] whitespace-nowrap" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.kcsStandard)}
                            items={['Y', 'N']}
                            currentValue={searchState.kcsStandard}
                            onChangeValue={(value) => onSearchChange('kcsStandard', value)}
                            className="h-[44px] min-w-[237px] max-w-[237px]"
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>{' '}
                    <div className="flex  items-center gap-[20px]">
                        <Label text="재정PG" className="font-bold" width="min-w-[70px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.financePG)}
                            items={['폐지', '폐지아님']}
                            currentValue={searchState.financePG}
                            onChangeValue={(value) => onSearchChange('financePG', value)}
                            className="h-[44px] min-w-[257px] max-w-[257px]"
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>
                    <div className="flex   items-center gap-[20px]">
                        <Label text="담당TC" className="font-bold" width="min-w-[65px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.chargeTC)}
                            items={['선택']}
                            currentValue={searchState.chargeTC}
                            onChangeValue={(value) => onSearchChange('chargeTC', value)}
                            className="h-[44px] min-w-[262px] max-w-[262px]"
                        />
                    </div>
                    <span className={cn(styles.verticalBar)}></span>
                    <div className={cn(styles.flexRowGap20)}>
                        <Label text="담당PG" className="font-bold" width="min-w-[65px]" />
                        <Dropdown
                            label={onChangeDropdownLabel('선택', searchState.chargePG)}
                            items={['선택']}
                            currentValue={searchState.chargePG}
                            onChangeValue={(value) => onSearchChange('chargePG', value)}
                            className="h-[44px] min-w-[262px] max-w-[262px]"
                        />
                    </div>
                </div>
                <div className={cn(styles.flexColGap20, styles.borderBottom, styles.pb)}>
                    <div className={cn(styles.flexColGap10, styles.borderRight, 'min-w-[187px]')}>
                        <Label text="정보통신기술표준 분류체계" className="font-bold" width="min-w-[90px] whitespace-nowrap" />
                        <Button width="w-[86px]" fontWeight="bold" variant="blue" onClick={onOpenModal}>
                            검색
                        </Button>
                    </div>

                    <div className={cn(styles.flexColGap10)}>
                        <div className={cn(styles.flexRowGap20)}>
                            <Label text="기능 Domain" className="font-bold" width="min-w-[140px]" />
                            <span className={cn(styles.verticalBar)}></span>
                            <div className="flex  items-center gap-[20px]">
                                <Label text="대분류" className="whitespace-nowrap font-bold" width="min-w-[60px]" />
                                <div className={cn(styles.flexRowGap10)}>
                                    <Input
                                        name="informationCommunicationSortFunctionDomainBigCate"
                                        value={searchState.informationCommunicationSortFunctionDomainBigCate}
                                        onChange={(e) => onSearchChange('informationCommunicationSortFunctionDomainBigCate', e.currentTarget.value)}
                                        className="max-w-[80px]"
                                    />
                                    <Input
                                        name="informationCommunicationSortFunctionDomainBigText"
                                        value={searchState.informationCommunicationSortFunctionDomainBigText}
                                        onChange={(e) => onSearchChange('informationCommunicationSortFunctionDomainBigText', e.currentTarget.value)}
                                        className="min-w-[371px] max-w-[371px]"
                                    />
                                </div>
                            </div>
                            <span className={cn(styles.verticalBar)}></span>
                            <div className={cn(styles.flexRowGap20)}>
                                <Label text="중분류" className="whitespace-nowrap font-bold" width="min-w-[60px]" />
                                <div className={cn(styles.flexRowGap10)}>
                                    <Input
                                        name="informationCommunicationSortFunctionDomainMidCate"
                                        value={searchState.informationCommunicationSortFunctionDomainMidCate}
                                        onChange={(e) => onSearchChange('informationCommunicationSortFunctionDomainMidCate', e.currentTarget.value)}
                                        className="max-w-[80px]"
                                    />
                                    <Input
                                        name="informationCommunicationSortFunctionDomainMidText"
                                        value={searchState.informationCommunicationSortFunctionDomainMidText}
                                        onChange={(e) => onSearchChange('informationCommunicationSortFunctionDomainMidText', e.currentTarget.value)}
                                        className="min-w-[371px] max-w-[371px]"
                                    />
                                </div>
                            </div>
                        </div>
                        <span className={cn(styles.horizontalBar)}></span>
                        <div className={cn(styles.flexRowGap20)}>
                            <Label text="Technology Domain" className="font-bold" width="min-w-[140px] whitespace-nowrap" />
                            <span className={cn(styles.verticalBar)}></span>
                            <div className={cn(styles.flexRowGap20)}>
                                <Label text="대분류" className="whitespace-nowrap font-bold" width="min-w-[60px]" />
                                <div className={cn(styles.flexRowGap10)}>
                                    <Input
                                        name="informationCommunicationSortTechnologyDomainBigCate"
                                        value={searchState.informationCommunicationSortTechnologyDomainBigCate}
                                        onChange={(e) => onSearchChange('informationCommunicationSortTechnologyDomainBigCate', e.currentTarget.value)}
                                        className="max-w-[80px]"
                                    />
                                    <Input
                                        name="informationCommunicationSortTechnologyDomainBigText"
                                        value={searchState.informationCommunicationSortTechnologyDomainBigText}
                                        onChange={(e) => onSearchChange('informationCommunicationSortTechnologyDomainBigText', e.currentTarget.value)}
                                        className="min-w-[371px] max-w-[371px]"
                                    />
                                </div>
                            </div>
                            <span className={cn(styles.verticalBar)}></span>
                            <div className={cn(styles.flexRowGap20)}>
                                <Label text="중분류" className="whitespace-nowrap font-bold" width="min-w-[60px]" />
                                <div className={cn(styles.flexRowGap10)}>
                                    <Input
                                        name="informationCommunicationSortTechnologyDomainMidCate"
                                        value={searchState.informationCommunicationSortTechnologyDomainMidCate}
                                        onChange={(e) => onSearchChange('informationCommunicationSortTechnologyDomainMidCate', e.currentTarget.value)}
                                        className="max-w-[80px]"
                                    />
                                    <Input
                                        name="informationCommunicationSortTechnologyDomainMidText"
                                        value={searchState.informationCommunicationSortTechnologyDomainMidText}
                                        onChange={(e) => onSearchChange('informationCommunicationSortTechnologyDomainMidText', e.currentTarget.value)}
                                        className="min-w-[371px] max-w-[371px]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const Buttons = () => {
        return (
            <div className="flex justify-center gap-[12px]">
                <Button width="w-[86px]" fontWeight="bold" variant="default" onClick={onReset}>
                    초기화
                </Button>
                <Button width="w-[86px]" fontWeight="bold" variant="navy" onClick={onSubmit}>
                    검색
                </Button>
            </div>
        );
    };

    const Contents = () => {
        return (
            <AnimateHeight duration={300} easing="ease-in-out" height={isOpen ? 'auto' : 0} animateOpacity contentClassName="flex flex-col gap-[24px] bg-[#ECF2FE] p-[16px_20px] overflow-hidden">
                <SearchOptions />
                <Buttons />
            </AnimateHeight>
        );
    };

    return (
        <>
            <section>
                <AccorDionTitle />
                <Contents />
            </section>
            {isModalOpen && <InformationCommunicationSortModal onClose={setIsModalOpen} />}
        </>
    );
};

export default SearchSection;
