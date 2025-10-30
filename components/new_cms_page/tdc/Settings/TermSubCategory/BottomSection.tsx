import Pagination from '@/components/new_cms/common/Pagination';
import { SearchType } from '@/components/new_cms_page/tdc/Settings/TermSubCategory/index';
import Button from '@/components/ui/new-cms/Button';
import { Empty } from 'antd';
import _ from 'lodash';
import { usePathname, useRouter } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    setIsListAllModalOpen: (isOpen: boolean) => void;
    onSortSave: () => void;
    onDelete: () => void;
    searchState: SearchType;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows, setIsListAllModalOpen, onSortSave, onDelete, searchState }: Props) => {
    const router = useRouter();
    const path = usePathname();
    const onConfirm = (message: string) => {
        if (!selectedRows.length) return;

        return window.confirm(message);
    };

    const actions = {
        delete: {
            onClick: () => {
                const confirmed = onConfirm('선택한 코드를 삭제하시겠습니까?');
                if (!confirmed) return;
                onDelete();
            },
        },
        sort: {
            onClick: () => {
                onSortSave();
                return;
            },
        },
        create: {
            onClick: () => {
                router.push(`${path}/create`);
                return;
            },
        },
        listAll: {
            onClick: () => {
                setIsListAllModalOpen(true);
                return;
            },
        },
    };

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-96">
                {/*    <Button width="w-[120px]" fontWeight="bold" onClick={actions.listAll.onClick}>*/}
                {/*        전체조회*/}
                {/*    </Button>*/}
            </div>
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {totalCount < 1 && <Empty />}

            <div className="flex gap-3">
                <Button width="w-[120px]" fontWeight="bold" variant="red" onClick={actions.delete.onClick}>
                    삭제
                </Button>
                {!_.isEmpty(searchState.category) && (
                    <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.sort.onClick}>
                        정렬 저장
                    </Button>
                )}

                <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.create.onClick}>
                    등록
                </Button>
            </div>
        </section>
    );
};

export default BottomSection;
