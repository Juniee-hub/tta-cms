import AutoSendEmailHistoryListTable from '@/components/apps/ict-advisory-system/auto-send-email-history/components-auto-send-email-history';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 자동발송메일내역',
};

const AutoSendEmailHistoryList = () => {
    return <AutoSendEmailHistoryListTable />;
};

export default AutoSendEmailHistoryList;
