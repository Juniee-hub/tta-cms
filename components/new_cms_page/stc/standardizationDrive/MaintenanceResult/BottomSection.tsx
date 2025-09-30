'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    onClickSelectAllButton: (ids: string[]) => void;
    onClickUnSelectAllButton: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, onClickSelectAllButton, ids, onClickUnSelectAllButton, renderCount }: Props) => {
    function onClickSendReviewResultButton() {
        //TODO: 선택된 데이터 검토결과 제출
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
                                variant="default"
                                width="w-[120px]"
                                onClick={() => {
                                    onClickSelectAllButton(ids);
                                }}
                                fontWeight="bold"
                            >
                                전체선택
                            </Button>
                            <Button
                                variant="blue"
                                width="w-[120px]"
                                onClick={() => {
                                    onClickUnSelectAllButton();
                                }}
                                fontWeight="bold"
                            >
                                선택해제
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button variant="navy" width="w-[120px]" onClick={onClickSendReviewResultButton} fontWeight="bold">
                                검토결과제출
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
