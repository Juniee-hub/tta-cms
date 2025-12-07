'use client';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { WritingDraftModal, SetMeetingModal } from '@/components/new_cms/stc/modal';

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
    const router = useRouter();

    function onClickUnAdoptButton() {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터들의 상태값 초안작성중 상태로 변경 기능
        } else {
            window.alert('항목을 선택해주세요');
        }
    }
    function onClickAdoptedButton() {
        if (selectedRows.length > 0) {
            router.push('/apps/STC/standardizationDrive/standardAdoptionProcessing/adopt');
            //TODO: - 선택된 데이터들의 상태값 표준채택 상태로 변경 및 표준채택 지정을 위한 페이지 이동
        } else {
            window.alert('항목을 선택해주세요');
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
                            <Button width="w-[120px]" fontWeight="bold" variant="bgBlue" onClick={onClickUnAdoptButton}>
                                미채택
                            </Button>
                            <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={onClickAdoptedButton}>
                                채택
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
