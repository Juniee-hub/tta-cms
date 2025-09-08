import Pagination from '@/components/new_cms/common/Pagination';
import { Empty } from 'antd';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-center self-stretch">
            {totalCount > 0 && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {totalCount <= 0 && <Empty description={'데이터가 없습니다'} />}
        </section>
    );
};

export default BottomSection;
