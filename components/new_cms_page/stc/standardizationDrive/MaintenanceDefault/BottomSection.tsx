'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import { BottomContainer } from '@/components/new_cms/stc/container';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    function onClickMaintenanceTargetButton() {
        if (window.confirm('선택한 대상을 유지보수 대상으로 선정하시겠습니까?')) {
            if (window.confirm('선택된 데이터 상태값 유지보수 대상선정으로 변경하시겠습니까?')) {
                //TODO: 상태값 변경
            }
        }
    }

    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                    left: <></>,
                    right: (
                        <>
                            <Button variant="navy" width="w-[130px]" onClick={onClickMaintenanceTargetButton} fontWeight="bold">
                                유지보수 대상선정
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
