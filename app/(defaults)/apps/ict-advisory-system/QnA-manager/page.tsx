import QnAManagerListTable from '@/components/apps/ict-advisory-system/QnA-manager/components-qna-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQ List',
};

const QnAManagerList = () => {
    return <QnAManagerListTable />;
};

export default QnAManagerList;
