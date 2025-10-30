'use client';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { WritingDraftModal, SetMeetingModal } from '@/components/new_cms/stc/modal';
import { BottomContainer } from '@/components/new_cms/stc/container';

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

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, onClickSelectAllButton, onClickUnSelectAllButton, renderCount }: Props) => {
    const [isWritingDraftModalOpen, setIsWrightDraftModalOpen] = useState(false);
    const [isSetMeetingModalOpen, setIsSetMeetingModalOpen] = useState(false);

    function onClickOpinionDoneButton() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터 상태값 의견수렴완료 상태값으로 변경 기능(이전 상태)
        } else {
            window.alert('항목을 선택해주세요.');
        }
    }
    function onClickReviewGroupButton() {
        if (selectedRows.length > 0) {
            setIsSetMeetingModalOpen(true);
            //TODO: - 선택된 데이터들의 상태값 단체표준안심의 상태로 변경 기능
        } else {
            window.alert('항목을 선택해주세요.');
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
                            <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={onClickOpinionDoneButton}>
                                의견수렴완료
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={onClickReviewGroupButton}>
                                단체표준안심의
                            </Button>
                        </>
                    ),
                }}
            />

            {isWritingDraftModalOpen && <WritingDraftModal onClose={setIsWrightDraftModalOpen} />}
            {isSetMeetingModalOpen && <SetMeetingModal onClose={setIsSetMeetingModalOpen} />}
        </>
    );
};

export default BottomSection;
