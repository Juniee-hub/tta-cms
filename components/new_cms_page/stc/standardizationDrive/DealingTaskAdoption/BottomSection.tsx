import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { cn } from '@/lib/utils';
import { AdoptModal, NotAdoptModal } from '@/components/new_cms/stc/modal';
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
    const [isAdoptModalOpen, setIsAdoptModalOpen] = useState(false);
    const [isNotAdoptModalOpen, setIsNotAdoptModalOpen] = useState(false);
    const onClickNotAdoptedButton = () => {
        if (selectedRows.length > 0) {
            setIsNotAdoptModalOpen(true);
            //TODO: - 선택된 데이터에 대한 상태값 ‘채택불가’ 변경
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };
    const onClickAdoptedButton = () => {
        if (selectedRows.length > 0) {
            setIsAdoptModalOpen(true);
            //TODO: 과제채택처리 팝업 표출
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };
    const styles = {
        ctn: `relative mt-[34px] flex items-center justify-center self-stretch`,
        innerCtn: `absolute flex gap-[12px]`,
    };

    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                    left: (
                        <>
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
                            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onClickNotAdoptedButton}>
                                채택불가
                            </Button>
                            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickAdoptedButton}>
                                과제채택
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
