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
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, setSelectedRows, selectedRows }: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        if (selectedRows.length === 0) {
            return;
        }

        const confirm = window.confirm(message);

        if (confirm) {
            setSelectedRows([]);
            return;
        }

        return;
    };

    const actions = {
        delete: () => {
            onConfirm('선택한 템플릿을 삭제하시겠습니까?', () => {});
        },
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.delete}>
                선택 삭제
            </Button>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon />} href={ISO.MAIL_SENDER.TEMPLATE_MANAGEMENT_CREATE}>
                신규 등록
            </LinkButton>
        </section>
    );
};

export default BottomSection;
