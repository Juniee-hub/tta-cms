import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    id?: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows }: Props) => {
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const isSingleSelect = selectedRows.length === 1;

    const onConfirm = (message: string, callback?: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            return callback?.();
        }

        return;
    };

    const actions = {
        onApprove: () => {
            if (isSingleSelect) {
                return onConfirm('승인 하시겠습니까?', () => {
                    setSelectedRows([]);
                });
            }
        },
        onReject: () => {
            if (isSingleSelect) {
                return setIsRejectModalOpen(true);
            }
        },
        onSave: () => {
            onConfirm('저장 하시겠습니까?', () => {
                setIsRejectModalOpen(false);
                setSelectedRows([]);
            });
        },
    };

    return (
        <section className="mt-[34px] flex justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.onReject}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                    승인
                </Button>
            </div>
            <ReasonInputModal isOpen={isRejectModalOpen} onClose={() => setIsRejectModalOpen(false)} onSave={actions.onSave} />
        </section>
    );
};

export default BottomSection;
