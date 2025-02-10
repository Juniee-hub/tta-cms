import InfoProcessingLogListTable from '@/components/apps/InfoProcessingLog/components-apps-infoProcessingLog-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 개인정보처리이력 관리',
};

const InfoProcessingLog = () => {
    return <InfoProcessingLogListTable />;
};

export default InfoProcessingLog;
