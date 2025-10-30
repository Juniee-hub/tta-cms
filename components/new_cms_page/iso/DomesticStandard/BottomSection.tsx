import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import CompareModal from './CompareModal';
import { useDeleteNationalStandard } from './hooks/useNationalStandard';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: number[];
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows }: Props) => {
    const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
    const deleteMutation = useDeleteNationalStandard();

    const handleDelete = () => {
        if (selectedRows.length === 0) {
            alert('삭제할 항목을 선택해주세요.');
            return;
        }

        if (!confirm(`선택한 ${selectedRows.length}개 항목을 삭제하시겠습니까?`)) {
            return;
        }

        // 여러 항목 삭제는 순차적으로 처리
        Promise.all(selectedRows.map((no) => deleteMutation.mutateAsync(no)))
            .then(() => {
                alert('선택한 항목이 삭제되었습니다.');
            })
            .catch((error) => {
                console.error('삭제 중 오류 발생:', error);
                alert('삭제 중 오류가 발생했습니다.');
            });
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-60 gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red"
                    onClick={handleDelete}
                    disabled={deleteMutation.isPending || selectedRows.length === 0}
                >
                    {deleteMutation.isPending ? '삭제 중...' : '선택 삭제'}
                </Button>
                <Button width="w-[120px]" fontWeight="bold" onClick={() => setIsCompareModalOpen(true)}>
                    비교
                </Button>
            </div>
            <CompareModal isOpen={isCompareModalOpen} onClose={() => setIsCompareModalOpen(false)} />
        </section>
    );
};

export default BottomSection;
