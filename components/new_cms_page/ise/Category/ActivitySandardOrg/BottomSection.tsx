import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { PlusIcon } from '@radix-ui/react-icons';
import { StandardOrg } from '../api/codeManagement';

interface Props {
    currentPage: number;
    onPageChange: (page: number) => void;
    onClickCreate: () => void;
    sortedOrgs: StandardOrg[];
    onResetOrder: () => void;
    totalCount: number;
    totalPages: number;
}

const BottomSection = ({ currentPage, onPageChange, onClickCreate, sortedOrgs, onResetOrder, totalCount, totalPages }: Props) => {
    const safeCurrentPage = currentPage <= 0 ? 1 : currentPage;
    const safeTotalPages = totalPages <= 0 ? 1 : totalPages;
    const renderCount = 10;

    const handleSaveOrder = () => {
        const confirmed = window.confirm('출력 순서를 변경하시겠습니까?');
        
        if (confirmed) {
            console.log('저장할 순서:', sortedOrgs.map((org, index) => ({ seq: org.seq, ordr: index + 1 })));
            alert('순서가 저장되었습니다.');
        } else {
            onResetOrder();
            alert('순서가 원위치되었습니다.');
        }
    };

    const actions = {
        saveOrder: handleSaveOrder,
        create: () => {
            onClickCreate();
        },
    };

    return (
        <section className="mt-[34px] flex justify-between">
            <div className="flex flex-col gap-2">
                <span className="text-sm text-[#6D7882]">총 {totalCount}개</span>
            </div>
            <Pagination totalPage={safeTotalPages} currentPage={safeCurrentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" onClick={actions.saveOrder}>
                    순서 저장
                </Button>
                <Button width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} onClick={actions.create}>
                    신규 등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
