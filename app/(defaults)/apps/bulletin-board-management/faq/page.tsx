import ComponentsFaqList from '@/components/bulletin-board-management/components-faq-list';
import Link from 'next/link';

const FaqPage = () => {
    return (
        <div>
            <div className="panel overflow-x-hidden pt-5">
                <ComponentsFaqList />
            </div>
        </div>
    );
};

export default FaqPage;
