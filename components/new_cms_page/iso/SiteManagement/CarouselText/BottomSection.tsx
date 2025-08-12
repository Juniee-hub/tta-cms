import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';
import Pagination from '@/components/new_cms/common/Pagination';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows }: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };

    // TODO: 삭제 기능 추가 시 사용
    const actions = {
        onDelete: () => {
            if (selectedRows.length > 0) {
                onConfirm('삭제 하시겠습니까?', () => {
                    setSelectedRows([]);
                });
            }
        },
    };

    return (
        <section className="mt-[34px] flex w-full items-center justify-between self-stretch">
            <div className="w-96" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-[10px]">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    선택 삭제
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={ISO.SITE_MANAGEMENT.CAROUSEL_TEXT_CREATE}>
                    신규 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
