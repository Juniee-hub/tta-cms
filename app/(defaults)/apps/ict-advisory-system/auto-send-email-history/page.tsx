import AutoSendEmailHistoryListTable from '@/components/apps/ict-advisory-system/auto-send-email-history/components-auto-send-email-history';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Auto Send Email History List',
};

const AutoSendEmailHistoryList = () => {
    return <AutoSendEmailHistoryListTable />;
};

export default AutoSendEmailHistoryList;
