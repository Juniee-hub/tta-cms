import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    const onConfirm = (message: string) => {
        const confirm = window.confirm(message);

        //TODO: 발굴 및 삭제 기능 추가 시 사용
        if (confirm) {
            return;
        }

        return;
    };

    const handleSelectDiscover = () => {
        onConfirm('용어를 제안 상태로 변경하시겠습니까?');
    };
    const handleSelectDelete = () => {
        onConfirm('용어를 삭제 상태로 변경하시겠습니까?');
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={handleSelectDiscover}>
                    선택 발굴
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={handleSelectDelete}>
                    선택 삭제
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="w-60" />
        </section>
    );
};

export default BottomSection;
