import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { ChoanUpdateStatusCode } from '.';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    onClickSelectAllButton: (ids: string[]) => void;
    onClickUnSelectAllButton: () => void;
    onClickChoanUpdate: (code: ChoanUpdateStatusCode) => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, onClickSelectAllButton, onClickUnSelectAllButton, renderCount, onClickChoanUpdate }: Props) => {
    async function onClickWritingDraftButton() {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터들의 상태값 초안작성중 상태로 변경 기능
            onClickChoanUpdate(21);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }

    function onClickReviewOpinionButton() {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터 상태값 의견수렴결과검토로 변경 기능
            onClickChoanUpdate(28);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }
    function onClickReviewGroupButton() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 단체표준안심의 상태로 변경 기능 - 기술규격과 기술보고서만 상태 변경 가능. 표준은 운영위검토만 가능
            onClickChoanUpdate(30);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }
    function onClickSteeringCommitteeReviewButton() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 운영위검토 상태로 변경 기능 - 과제 구분 표준만 가능
            onClickChoanUpdate(93);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    }

    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                    left: (
                        <>
                            {' '}
                            <Button
                                width="w-[120px]"
                                fontWeight="bold"
                                variant="blue"
                                onClick={() => {
                                    onClickSelectAllButton(ids);
                                }}
                            >
                                전체선택
                            </Button>
                            <Button
                                width="w-[120px]"
                                fontWeight="bold"
                                variant="default"
                                onClick={() => {
                                    onClickUnSelectAllButton();
                                }}
                            >
                                선택해제
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={onClickWritingDraftButton}>
                                초안작성중
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={onClickReviewOpinionButton}>
                                의견수렴결과검토
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={onClickReviewGroupButton}>
                                단체표준안심의
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onClickSteeringCommitteeReviewButton}>
                                운영위검토
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
