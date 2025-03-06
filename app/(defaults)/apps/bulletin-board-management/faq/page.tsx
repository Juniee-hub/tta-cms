import ComponentsFaqList from '@/components/bulletin-board-management/faq/components-faq-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - FAQ 관리',
};


const FaqPage = () => {
    return (
        <ComponentsFaqList />
    );
};

export default FaqPage;
