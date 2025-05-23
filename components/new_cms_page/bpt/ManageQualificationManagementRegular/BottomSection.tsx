import Button from '@/components/ui/new-cms/Button';
import Pagination from '@/components/new_cms/common/Pagination';
import { SearchType } from '.';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    searchState: SearchType;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, searchState }: Props) => {
    const buttonLeft = (searchState) => {
        switch (searchState.range) {
            case '유효회원':
                return <></>;
            case '납입유예':
                return <></>;
            case '투표권 상실':
                return <></>;
            case '자격 정지':
                return (
                    <Button width="w-[120px]" variant="red" fontWeight="bold">
                        자격정지 처리
                    </Button>
                );
            case '제명':
                return <></>;
        }
    };
    const buttonRight = (searchState) => {
        switch (searchState.range) {
            case '유효회원':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold">
                            투표권 상실 처리
                        </Button>

                        <Button width="w-[120px]" variant="blue" fontWeight="bold">
                            납입유예 처리
                        </Button>

                        <Button width="w-[120px]" fontWeight="bold" variant="navy">
                            메일 발송
                        </Button>
                    </>
                );
            case '납입유예':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold">
                            투표권 상실 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy">
                            메일 발송
                        </Button>
                    </>
                );
            case '투표권 상실':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold">
                            자격정지 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy">
                            메일 발송
                        </Button>
                    </>
                );
            case '자격 정지':
                return (
                    <>
                        <Button width="w-[120px]" variant="red" fontWeight="bold">
                            자격정지 처리
                        </Button>
                        <Button width="w-[120px]" fontWeight="bold" variant="navy">
                            메일 발송
                        </Button>
                    </>
                );
            case '제명':
                return <></>;
        }
    };

    return (
        <section className="relative mt-[34px] flex items-center justify-center self-stretch">
            <div className="absolute left-0 flex gap-3">{buttonLeft(searchState)}</div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="absolute right-0 flex gap-3">{buttonRight(searchState)}</div>
        </section>
    );
};

export default BottomSection;
