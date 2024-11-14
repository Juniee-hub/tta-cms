import InfoProcessingLogListTable from '@/components/apps/InfoProcessingLog/components-apps-infoProcessingLog-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Info Processing Log List',
};

const InfoProcessingLog = () => {
    return <InfoProcessingLogListTable />;
};

export default InfoProcessingLog;
