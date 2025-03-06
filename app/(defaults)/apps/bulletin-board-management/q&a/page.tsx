import ComponentsQAndAList from '@/components/bulletin-board-management/qna/components-qna-list';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - Q&A관리',
};


const QAndAPage = () => {
    return (
        <ComponentsQAndAList />
    );
};

export default QAndAPage;
