import QnAManagerListTable from '@/components/apps/ict-advisory-system/QnA-manager/components-qna-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - Q&A관리',
};

const QnAManagerList = () => {
    return <QnAManagerListTable />;
};

export default QnAManagerList;
