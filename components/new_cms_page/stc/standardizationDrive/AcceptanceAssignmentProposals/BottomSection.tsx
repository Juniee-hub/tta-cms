import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { DeleteModal } from '@/components/new_cms/stc/modal';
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
    onDelete: () => void
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, onClickSelectAllButton, onClickUnSelectAllButton, renderCount, onDelete }: Props) => {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const onClickDeleteButton = () => {
        if (selectedRows.length > 0) {
            setIsModalOpen(true);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };
    const onClickRegisterButton = () => {
        router.push('/apps/STC/standardizationDrive/acceptanceAssignmentProposals/detail');
        //TODO: 선택된 데이터 과제제안검토처리를 위한 '접수' 상태값으로 변경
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
                            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onClickDeleteButton}>
                                삭제
                            </Button>
                            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickRegisterButton}>
                                접수
                            </Button>
                        </>
                    ),
                }}
            />

            {isModalOpen && <DeleteModal onClose={setIsModalOpen} selectedRows={selectedRows} onDelete={onDelete} />}
        </>
    );
};

export default BottomSection;
