import Pagination from '@/components/new_cms/common/Pagination';
import { Empty } from 'antd';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    isShow: boolean;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, isShow }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-center self-stretch">
            {isShow && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
            {!isShow && <Empty />}
        </section>
    );
};

export default BottomSection;
