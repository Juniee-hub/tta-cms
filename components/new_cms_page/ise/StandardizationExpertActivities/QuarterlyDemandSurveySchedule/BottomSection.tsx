import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISE } from '@/constants/routes';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setSelectedRows: (rows: string[]) => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setSelectedRows }: Props) => {
    const onConfirm = (message: string, callback: () => void) => {
        const confirmed = window.confirm(message);
        if (confirmed) {
            callback();
        }

        return;
    };
    const actions = {
        onDelete: () => {
            if (selectedRows.length === 0) {
                return;
            }
            onConfirm('삭제 하시겠습니까?', () => {
                setSelectedRows([]);
            });
        },
    };
    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex gap-3" />
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.onDelete}>
                    시즌 삭제
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" href={ISE.STANDARDIZATION_EXPERT_ACTIVITIES.QUARTERLY_DEMAND_SURVEY_SCHEDULE_CREATE}>
                    시즌 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;
