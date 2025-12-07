'use client';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { SearchType } from '.';
import Button from '@/components/ui/new-cms/Button';
import Checkbox from '@/components/new_cms/common/form/Checkbox';
import Label from '@/components/new_cms/common/form/Label';
import Input from '@/components/ui/new-cms/Input';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { ControlDateRangePicker } from '@/components/new_cms/stc/input';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Props {
    searchState: SearchType;
    onSearchChange: (key: keyof SearchType, value: any) => void;
    onSubmit: () => void;
    onReset: () => void;
}

const SearchSection = ({ searchState, onSearchChange, onSubmit, onReset }: Props) => {
    const ORG_POSITION_DROPDOWN_ITEMS = [`의장`, `부의장`, `간사`];
    const [userClassification, setUserClassification] = useState(`창구담당자`);
    const userClassificationCheckboxData = [`창구담당자`, `내부직원`, `위원`];
    const MEMBER_TYPE_DROP_DOWN_ITEMS = [`일반위원`, `특별위원`, `위촉위원`, `당연직`, `참관인`];
    const VARIATION_CLASSIFICATION_DROPDOWN_ITEMS = [
        `활동중`,
        `해임`,
        `탈퇴`,
        `변경`,
        `자격정지`,
        `승인요청`,
        `변경요청`,
        `탈퇴요청`,
        `승인거부`,
        `활동정지`,
        `임기연장요청`,
        `투표권상실`,
        `제명`,
    ];

    const styles = {
        flexRowGap10: `flex items-center gap-[10px]`,
        flexRowGap20: `flex items-center gap-[20px]`,
        flexColGap10: `flex flex-col gap-[10px]`,
        pb: `pb-2.5`,
        borderBottom: ` border-b-[1px] border-b-[#cdd1d0]`,
        borderRight: `border-r-[1px] border-r-[#cdd1d0]`,
        verticalBar: `block h-[34px] min-w-[1px] shrink-0 bg-[#d9d9d9]`,
        horizontalBar: `block h-[1px] w-full shrink-0 self-stretch bg-[#d9d9d9]`,
    };

    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== '' ? currentValue : label}`;
    };

    function onClickSearchOrgCodeButton() {
        // TODO: 검색 이벤트 추가
    }

    // 🔹 JSX만 반환하는 렌더 함수 (컴포넌트 X)
    const renderSearchOptions = () => (
        <div className={cn(styles.flexColGap10)}>
            {/* 1줄차 : 성명 / 사업참가자명 / 위원회코드 */}
            <div className={cn(styles.flexRowGap20, styles.borderBottom, styles.pb)}>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="성명" className="font-bold" width="min-w-[55px]" />
                    <Input
                        name="성명"
                        value={searchState.name}
                        onChange={(e) => onSearchChange('name', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <span className={cn(styles.verticalBar)}></span>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="사업참가자명" className="font-bold" width="min-w-[80px]" />
                    <Input
                        name="사업참가자명"
                        value={searchState.businessParticipantName}
                        onChange={(e) => onSearchChange('businessParticipantName', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <div className={cn(styles.flexRowGap10)}>
                    <Label text="위원회코드" className="font-bold" width="min-w-[65px]" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.orgCodeCate)}
                        items={['위원회 코드']}
                        currentValue={searchState.orgCodeCate}
                        onChangeValue={(value) => onSearchChange('orgCodeCate', value)}
                        className="h-[44px] min-w-[180px]"
                    />
                    <Input
                        name="위원회코드"
                        className="min-w-[284px]"
                        value={searchState.orgCodeSearchValue}
                        onChange={(e) => onSearchChange('orgCodeSearchValue', e.currentTarget.value)}
                    />
                    <Button width="min-w-[86px] w-[86px]" fontWeight="bold" variant="navy" onClick={onClickSearchOrgCodeButton}>
                        검색
                    </Button>
                </div>
            </div>

            {/* 2줄차 : 부서 / 위원회직책 / 사용자구분 */}
            <div className={cn(styles.flexRowGap20, styles.borderBottom, styles.pb)}>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="부서" className="font-bold" width="min-w-[55px]" />
                    <Input
                        name="team"
                        value={searchState.team}
                        onChange={(e) => onSearchChange('team', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <span className={cn(styles.verticalBar)}></span>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="위원회직책" className="font-bold" width="min-w-[80px]" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.orgPosition)}
                        items={ORG_POSITION_DROPDOWN_ITEMS}
                        currentValue={searchState.orgPosition}
                        onChangeValue={(value) => onSearchChange('orgPosition', value)}
                        className="h-[44px] w-[300px]"
                    />
                </div>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="사용자구분" className="font-bold" width="min-w-[65px]" />
                    {userClassificationCheckboxData.map((item, idx) => (
                        <Checkbox
                            key={item + idx}
                            label={item}
                            isChecked={item === userClassification}
                            setIsChecked={() => setUserClassification(item) as unknown as React.SetStateAction<boolean>}
                        />
                    ))}
                </div>
            </div>

            {/* 3줄차 : 경력 / 위원종류 / 변동구분 */}
            <div className={cn(styles.flexRowGap20, styles.borderBottom, styles.pb)}>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="경력" className="font-bold" width="min-w-[55px]" />
                    <Input
                        name="career"
                        value={searchState.career}
                        onChange={(e) => onSearchChange('career', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <span className={cn(styles.verticalBar)}></span>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="위원종류" className="font-bold" width="min-w-[80px]" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.memberType)}
                        items={MEMBER_TYPE_DROP_DOWN_ITEMS}
                        currentValue={searchState.memberType}
                        onChangeValue={(value) => onSearchChange('memberType', value)}
                        className="h-[44px] w-[300px]"
                    />
                </div>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="변동구분" className="font-bold" width="min-w-[65px]" />
                    <Dropdown
                        label={onChangeDropdownLabel('선택', searchState.variationClassification)}
                        items={VARIATION_CLASSIFICATION_DROPDOWN_ITEMS}
                        currentValue={searchState.variationClassification}
                        onChangeValue={(value) => onSearchChange('variationClassification', value)}
                        className="h-[44px] w-[300px]"
                    />
                </div>
            </div>

            {/* 4줄차 : 내선번호 / 핸드폰 / 이메일 */}
            <div className={cn(styles.flexRowGap20, styles.borderBottom, styles.pb)}>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="내선번호" className="font-bold" width="min-w-[55px]" />
                    <Input
                        name="extension"
                        value={searchState.extension}
                        onChange={(e) => onSearchChange('extension', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <span className={cn(styles.verticalBar)}></span>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="핸드폰" className="font-bold" width="min-w-[80px]" />
                    <Input
                        name="phone"
                        value={searchState.phone}
                        onChange={(e) => onSearchChange('phone', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="이메일" className="font-bold" width="min-w-[65px]" />
                    <Input
                        name="email"
                        value={searchState.email}
                        onChange={(e) => onSearchChange('email', e.currentTarget.value)}
                        className="w-[300px]"
                    />
                </div>
            </div>

            {/* 5줄차 : 활동기간 (시작/종료) */}
            <div className={cn(styles.flexRowGap20, styles.borderBottom, styles.pb)}>
                <div className={cn(styles.flexRowGap20)}>
                    <Label text="활동기간" className="font-bold" width="min-w-[55px] whitespace-nowrap" />
                    <div className={cn('flex items-center justify-center gap-[10px]')}>
                        <FormInputCalendar
                            name="표준개정일-시작일"
                            defaultValue={searchState.activityPeriodStart?.toString()}
                            onChange={(value) => onSearchChange('activityPeriodStart', value)}
                            width="w-[300px]"
                        />
                        <span className="text-[15px] font-medium leading-[10%] text-[#1e2124]">~</span>
                        <FormInputCalendar
                            name="표준개정일-종료일"
                            defaultValue={searchState.activityPeriodEnd?.toString()}
                            onChange={(value) => onSearchChange('activityPeriodEnd', value)}
                            width="w-[300px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const handleSubmit = () => {
        // 사용자구분을 searchState에 반영
        onSearchChange('userClassification', userClassification);
        onSubmit();
    };

    const renderButtons = () => (
        <div className="flex justify-center gap-[12px]">
            <Button width="w-[86px]" fontWeight="bold" variant="default" onClick={onReset}>
                초기화
            </Button>
            <Button width="w-[86px]" fontWeight="bold" variant="navy" onClick={handleSubmit}>
                검색
            </Button>
        </div>
    );

    return (
        <section>
            <div className="mt-[20px] flex flex-col gap-[24px] overflow-hidden border-t-[1px] border-t-[#052561] bg-[#ECF2FE] p-[16px_20px]">
                {renderSearchOptions()}
                {renderButtons()}
            </div>
        </section>
    );
};

export default SearchSection;
