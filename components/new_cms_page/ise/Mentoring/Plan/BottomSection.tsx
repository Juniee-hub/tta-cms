import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { useIseExpertActivitiesApi } from '@/components/new_cms_page/ise/StandardizationExpertActivities/api/expertActivities';

interface Props {
    totalCount: number;
    totalPages: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
    setIsModalOpen: (open: boolean) => void;
    refetchData: () => void;
}

const BottomSection = ({ totalCount, totalPages, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows, setIsModalOpen, refetchData }: Props) => {
    const { updatePlanList } = useIseExpertActivitiesApi();

    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    const handleStatusUpdate = async (status: string) => {
        try {
            // UpdatePlanList API 호출
            // API 명세에 따라 파라미터 구조를 조정해야 할 수 있습니다
            await updatePlanList({
                updateList: selectedRows.map(id => ({
                    mtrgPlanSeq: parseInt(id),
                    stu: status,
                })),
            });
            
            alert('상태가 변경되었습니다.');
            setSelectedRows([]);
            refetchData();
        } catch (error) {
            console.error('상태 변경 실패:', error);
            alert('상태 변경에 실패했습니다.');
        }
    };

    const actions = {
        onUnApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('미승인 하시겠습니까?', () => {
                handleStatusUpdate('01'); // 01: 대기
            });
        },
        onReject: () => {
            if (selectedRows.length !== 1) {
                alert('반려는 한 개의 항목만 선택해야 합니다.');
                return;
            }
            setIsModalOpen(true);
        },
        onApprove: () => {
            if (selectedRows.length === 0) {
                alert('선택된 항목이 없습니다.');
                return;
            }
            onConfirm('승인 하시겠습니까?', () => {
                handleStatusUpdate('02'); // 02: 승인
            });
        },
    };
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onUnApprove}>
                    미승인
                </Button>
            </div>
            <Pagination totalPage={totalPages} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.onReject}>
                    반려
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.onApprove}>
                    승인
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
