import PersonalInfoAccessHistoryTable from '@/components/apps/ict-advisory-system/manage-member/personal-info-access-history/components-apps-personal-info-access-history-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 개인정보열람이력관리',
};

const PersonalInfoAccessHistoryList = () => {
    return <PersonalInfoAccessHistoryTable />;
};

export default PersonalInfoAccessHistoryList;
