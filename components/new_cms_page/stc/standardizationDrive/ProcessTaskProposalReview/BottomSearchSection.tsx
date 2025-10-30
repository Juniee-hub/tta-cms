import { cn } from '@/lib/utils';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ReviewSearchType } from '.';
import Button from '@/components/ui/new-cms/Button';

const DROPDOWN_ITEMS = [
    '전체',
    '프로젝트조정위원회 (PCG)',
    '전략계획위원회 (SPC)',
    '정보통신용어표준화위원회 (WORDSTD)',
    '통신망 기술위원회 (TC2)',
    'ICT 융합 기술위원회 (TC4)',
    '정보보호 기술위원회 (TC5)',
    '소프트웨어/콘텐츠 기술위원회 (TC6)',
    '방송 기술위원회 (TC8)',
    '방송 기술위원회 (TC8)',
    '지능정보기반 기술위원회 (TC010)',
    '이동통신 기술위원회 (TCD11)',
];

interface Props {
    searchState: ReviewSearchType;
    onSearchChange: (key: keyof ReviewSearchType, value: string) => void;
    onSubmit: () => void;
}

const BottomSearchSection = ({ searchState, onSearchChange, onSubmit }: Props) => {
    const styles = { ctn: `mt-[34px] flex justify-end items-center gap-2.5 self-stretch h-[44px]` };
    const onChangeDropdownLabel = (label: string, currentValue: string) => {
        return `${currentValue !== label ? currentValue : label}`;
    };
    const onClickRequestReviewButton = () => {
        //TODO: 클릭 시 체크박스 선택된 게시글을 [드롭다운]을 통해 선택된 사용자(138p)기술위원회의 과제검토결과작성 목록 표출 및 ‘검토의뢰’ 상태 변경
        //TODO: 사용자 화면에서 검토결과서 작성, 사용자에서 검토결과서 작성 완료 시 검토결과서제출완료 상태값 변경
    };

    const onClickConsiderButton = () => {
        //TODO: - 클릭 시 선택된 데이터에 대한 상태값 ‘운영위심의’ 변경- 운영위심의로 변경 되기 위해서는 검토결과서제출완료 일 때 변경 가능
    };

    return (
        <section className={cn(styles.ctn)}>
            <Button width="w-[120px]" fontWeight="bold" variant="skyBlue">
                신청중
            </Button>
            <Dropdown
                label={onChangeDropdownLabel('10', searchState.cate)}
                items={DROPDOWN_ITEMS}
                currentValue={searchState.cate}
                onChangeValue={(value) => onSearchChange('cate', value)}
                className="max-w-[290px]"
            />
            <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={onClickRequestReviewButton}>
                검토의뢰
            </Button>
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickConsiderButton}>
                운영위심의
            </Button>
        </section>
    );
};

export default BottomSearchSection;
