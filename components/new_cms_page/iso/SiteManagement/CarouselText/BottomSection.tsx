import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';
import Pagination from '@/components/new_cms/common/Pagination';
import { useDeleteContent } from '../hooks/useSiteManagement';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    pageSize: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize, selectedRows, setSelectedRows }: Props) => {
    const totalPages = Math.ceil(totalCount / pageSize);
    const { mutate: deleteContent, isPending: isDeleting } = useDeleteContent();

    // 선택 삭제 핸들러
    const handleDelete = () => {
        if (selectedRows.length === 0) {
            alert('삭제할 항목을 선택해주세요.');
            return;
        }

        if (!confirm(`선택한 ${selectedRows.length}개의 항목을 삭제하시겠습니까?`)) {
            return;
        }

        // 선택된 각 항목을 순차적으로 삭제
        selectedRows.forEach((bannerId) => {
            deleteContent({ bannerId }, {
                onSuccess: () => {
                    setSelectedRows([]);
                },
            });
        });
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="w-96" />
            <Pagination 
                totalPage={totalPages} 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={renderCount} 
            />
            <div className="flex gap-[10px]">
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="red" 
                    onClick={handleDelete}
                    disabled={selectedRows.length === 0 || isDeleting}
                >
                    {isDeleting ? '처리중...' : '선택 삭제'}
                </Button>
                <LinkButton 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    variant="navy" 
                    leftIcon={<PlusIcon className="size-5" />} 
                    href={ISO.SITE_MANAGEMENT.CAROUSEL_TEXT_CREATE}
                >
                    신규 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
