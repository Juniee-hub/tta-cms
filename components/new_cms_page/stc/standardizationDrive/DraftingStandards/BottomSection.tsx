import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { AdoptModal, NotAdoptModal } from '@/components/new_cms/stc/modal';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    onClickSelectAllButton: (ids: string[]) => void;
    onClickUnSelectAllButton: () => void;
    considerDraft: () => void;
    completeDraft: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, onClickSelectAllButton, onClickUnSelectAllButton, considerDraft, completeDraft, renderCount }: Props) => {
    const [isAdoptModalOpen, setIsAdoptModalOpen] = useState(false);
    const [isNotAdoptModalOpen, setIsNotAdoptModalOpen] = useState(false);
    const onClickConsiderButton = () => {
        if (selectedRows.length > 0) {
            //TODO: 운영위 심의 이벤트 추가
            considerDraft();
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };
    const onClickDoneButton = () => {
        if (selectedRows.length > 0) {
            //TODO: - 선택된 데이터에 대한 상태값 초안작성완료 지정 기능
            completeDraft();
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };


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
                                width="w-[140px]"
                                fontWeight="bold"
                                variant="blue"
                                onClick={() => {
                                    onClickSelectAllButton(ids);
                                }}
                            >
                                전체선택
                            </Button>
                            <Button
                                width="w-[140px]"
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
                            <Button width="w-[140px]" fontWeight="bold" variant="blue" onClick={onClickConsiderButton}>
                                운영위심의
                            </Button>
                            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickDoneButton}>
                                초안작성완료
                            </Button>
                        </>
                    ),
                }}
            />

            {isAdoptModalOpen && <AdoptModal onClose={setIsAdoptModalOpen} />}
            {isNotAdoptModalOpen && <NotAdoptModal onClose={setIsNotAdoptModalOpen} />}
        </>
    );
};

export default BottomSection;
