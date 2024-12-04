import ComponentsQAndAList from '@/components/bulletin-board-management/components-qanda-list';
import Link from 'next/link';

const QAndAPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsQAndAList />
            </div>
        </div>
    );
};

export default QAndAPage;
