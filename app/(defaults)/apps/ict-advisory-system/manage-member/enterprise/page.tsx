import EnterpriseListTable from '@/components/apps/ict-advisory-system/manage-member/enterprise/components-apps-enterprise-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 관리자',
};

const EnterpriseList = () => {
    return <EnterpriseListTable />;
};

export default EnterpriseList;
