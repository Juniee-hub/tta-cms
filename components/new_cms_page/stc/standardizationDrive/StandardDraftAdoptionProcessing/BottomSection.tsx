import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    handleSelectAll: (ids: string[]) => void;
    handleUnSelectAll: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, handleSelectAll, handleUnSelectAll, renderCount }: Props) => {
    function handleWritingDraft() {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터들의 상태값 초안작성중 상태로 변경 기능
        }
    }

    function handleReviewOpinion() {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터 상태값 의견수렴결과검토로 변경 기능
        }
    }
    function handleReviewGroup() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 단체표준안심의 상태로 변경 기능 - 기술규격과 기술보고서만 상태 변경 가능. 표준은 운영위검토만 가능
        }
    }
    function handleSteeringCommitteeReview() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 운영위검토 상태로 변경 기능 - 과제 구분 표준만 가능
        }
    }
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    return (
        <>
            <section className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn, 'left-0')}>
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="blue"
                        onClick={() => {
                            handleSelectAll(ids);
                        }}
                    >
                        전체선택
                    </Button>
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            handleUnSelectAll();
                        }}
                    >
                        선택해제
                    </Button>
                </div>
                <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
                <div className={cn(styles.innerCtn, 'right-0')}>
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleWritingDraft}>
                        초안작성중
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={handleReviewOpinion}>
                        의견수렴결과검토
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={handleReviewGroup}>
                        단체표준안심의
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSteeringCommitteeReview}>
                        운영위검토
                    </Button>
                </div>
            </section>
        </>
    );
};

export default BottomSection;
