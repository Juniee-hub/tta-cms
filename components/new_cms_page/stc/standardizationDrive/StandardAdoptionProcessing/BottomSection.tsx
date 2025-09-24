'use client';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import WritingDraftModal from '@/components/new_cms/stc/modal/WritingDraftModal';
import SetMeetingModal from '@/components/new_cms/stc/modal/SetMeetingModal';
import { useRouter } from 'next/navigation';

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
    const router = useRouter();

    function handleUnAdopt() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 초안작성중 상태로 변경 기능
        } else {
            window.alert('항목을 선택해주세요');
        }
    }
    function handleAdopt() {
        if (selectedRows.length > 0) {
            router.push('/stc/standardizationDrive/standardAdoptionProcessing/adopt');
            //TODO: - 선택된 데이터들의 상태값 표준채택 상태로 변경 및 표준채택 지정을 위한 페이지 이동
        } else {
            window.alert('항목을 선택해주세요');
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
                    <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={handleUnAdopt}>
                        미채택
                    </Button>
                    <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={handleAdopt}>
                        채택
                    </Button>
                </div>
            </section>
            {isWritingDraftModalOpen && <WritingDraftModal onClose={setIsWrightDraftModalOpen} />}
            {isSetMeetingModalOpen && <SetMeetingModal onClose={setIsSetMeetingModalOpen} />}
        </>
    );
};

export default BottomSection;
