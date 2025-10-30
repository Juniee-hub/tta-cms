import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    selectedRows: string[];
    onBulkUpdateUseYn?: (useYn: 'Y' | 'N') => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, setSelectedRows, selectedRows, onBulkUpdateUseYn }: Props) => {
    const handleUnuse = () => {
        if (selectedRows.length === 0) {
            alert('미사용 처리할 항목을 선택해주세요.');
            return;
        }

        const confirmed = window.confirm(`선택한 ${selectedRows.length}개 항목을 미사용으로 변경하시겠습니까?`);
        if (confirmed && onBulkUpdateUseYn) {
            onBulkUpdateUseYn('N');
        }
    };

    const handleUse = () => {
        if (selectedRows.length === 0) {
            alert('사용 처리할 항목을 선택해주세요.');
            return;
        }

        const confirmed = window.confirm(`선택한 ${selectedRows.length}개 항목을 사용으로 변경하시겠습니까?`);
        if (confirmed && onBulkUpdateUseYn) {
            onBulkUpdateUseYn('Y');
        }
    };
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex w-96 gap-3">
                {/* 일괄 삭제 기능 제거 */}
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex w-96 gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={handleUnuse}>
                    미사용
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={handleUse}>
                    사용
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon />} href={ISO.CODE_MANAGEMENT.CODE_DETAIL_CREATE}>
                    신규 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
