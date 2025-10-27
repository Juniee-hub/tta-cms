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
            {totalCount < 1 && <Empty />}
        </section>
    );
};

export default BottomSection;
