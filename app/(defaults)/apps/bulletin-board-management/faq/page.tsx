import ComponentsFaqList from '@/components/bulletin-board-management/components-faq-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - FAQ 관리',
};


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
