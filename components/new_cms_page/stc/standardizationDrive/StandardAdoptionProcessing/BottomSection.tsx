'use client';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import WritingDraftModal from '@/components/new_cms/stc/modal/WritingDraftModal';
import SetMeetingModal from '@/components/new_cms/stc/modal/SetMeetingModal';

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
    const [isWritingDraftModalOpen, setIsWrightDraftModalOpen] = useState(false);
    const [isSetMeetingModalOpen, setIsSetMeetingModalOpen] = useState(false);
    function handleWritingDraft() {
        if (selectedRows.length > 0) {
            setIsWrightDraftModalOpen(true);
        }
    }
    function handleOpinionDone() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터 상태값 의견수렴완료 상태값으로 변경 기능(이전 상태)
        }
    }
    function handleReviewGroup() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 단체표준안심의 상태로 변경 기능
        }
    }
    function handleSetMeeting() {
        if (selectedRows.length > 0) {
            setIsSetMeetingModalOpen(true);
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
                    {/* <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={handleWritingDraft}>
                        초안작성중
                    </Button> */}
                    <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={handleOpinionDone}>
                        의견수렴완료
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={handleReviewGroup}>
                        단체표준안심의
                    </Button>
                    {/* <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={handleSetMeeting}>
                        회의 지정
                    </Button> */}
                </div>
            </section>
            {isWritingDraftModalOpen && <WritingDraftModal onClose={setIsWrightDraftModalOpen} />}
            {isSetMeetingModalOpen && <SetMeetingModal onClose={setIsSetMeetingModalOpen} />}
        </>
    );
};

export default BottomSection;
