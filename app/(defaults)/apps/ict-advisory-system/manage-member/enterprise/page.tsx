import EnterpriseListTable from '@/components/apps/ict-advisory-system/manage-member/enterprise/components-apps-enterprise-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Enterprise List',
};

const EnterpriseList = () => {
    return <EnterpriseListTable />;
};

export default EnterpriseList;
