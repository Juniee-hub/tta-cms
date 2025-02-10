import SendingMailTable from '@/components/apps/ict-advisory-system/sending-mail/components-sending-mail';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 메일발송',
};

const SendingMailList = () => {
    return <SendingMailTable />;
};

export default SendingMailList;
