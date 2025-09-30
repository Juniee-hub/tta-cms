'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    function onClickCheckRegisterButton() {
        //TODO: 택된 데이터 접수확인을 통해 작성된 제안서/표준화과제/표준공고 의 IPR 유무 상태값이 N -> Y로 변경 후 관련된 제안서/표준화과제/표준공고 데이터는 IPR 확약서 미제출에서 확인 가능
    }

    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                    right: (
                        <Button width="w-[120px]" variant="navy" onClick={onClickCheckRegisterButton} fontWeight="bold">
                            접수확인
                        </Button>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
