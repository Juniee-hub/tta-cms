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
            onConfirm('선택한 코드 그룹을 삭제하시겠습니까?', () => {});
        },
        unuse: () => {
            //TODO: selectedRows id를 기반으로 미사용, 사용 api 처리 필요
            onConfirm('선택한 코드 그룹을 미사용 상태로 변경하시겠습니까?', () => {});
        },
        use: () => {
            onConfirm('선택한 코드 그룹을 사용 상태로 변경하시겠습니까?', () => {});
        },
    };
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex w-96 gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.delete}>
                    삭제
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex w-96 gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={actions.unuse}>
                    미사용
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="deepBlue" onClick={actions.use}>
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
