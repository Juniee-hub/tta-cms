import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';

import { useRouter } from 'next/navigation';
import { BottomContainer } from '@/components/new_cms/stc/container';
import { ChoanUpdateStatusCode } from '../useStandardQueries';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[];
    ids: string[];
    onClickSelectAllButton: (ids: string[]) => void;
    onClickUnSelectAllButton: () => void;
    handleUpdateChoanStatus: (code: ChoanUpdateStatusCode) => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, selectedRows, ids, onClickSelectAllButton, onClickUnSelectAllButton, renderCount, handleUpdateChoanStatus }: Props) => {
    const router = useRouter();
    const onClickDraftWritingButton = () => {
        if (selectedRows.length > 0) {
            //TODO: 선택된 데이터에 대한 상태값 초안작성중 지정 기능(모든 이력 남김)
            handleUpdateChoanStatus(21);
        } else {
            window.alert('항목을 선택해 주세요.');
        }
    };
    const onClickRegisterButton = () => {
        router.push('/apps/STC/standardizationDrive/collectiveProcessing/register');
    };

    return (
        <>
            <BottomContainer
                variant="pagination"
                pagination={{
                    pagination: <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />,
                    left: (
                        <>
                            {' '}
                            <Button
                                width="w-[140px]"
                                fontWeight="bold"
                                variant="blue"
                                onClick={() => {
                                    onClickSelectAllButton(ids);
                                }}
                            >
                                전체선택
                            </Button>
                            <Button
                                width="w-[140px]"
                                fontWeight="bold"
                                variant="default"
                                onClick={() => {
                                    onClickUnSelectAllButton();
                                }}
                            >
                                선택해제
                            </Button>
                        </>
                    ),
                    right: (
                        <>
                            <Button width="w-[140px]" fontWeight="bold" variant="bgBlue" onClick={onClickDraftWritingButton}>
                                초안작성중
                            </Button>
                            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onClickRegisterButton}>
                                의견수렴등록
                            </Button>
                        </>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
