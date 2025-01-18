import PersonalInfoAccessHistoryTable from '@/components/apps/ict-advisory-system/manage-member/personal-info-access-history/components-apps-personal-info-access-history-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Personal Info Access History List',
};

const PersonalInfoAccessHistoryList = () => {
    return <PersonalInfoAccessHistoryTable />;
};

export default PersonalInfoAccessHistoryList;
