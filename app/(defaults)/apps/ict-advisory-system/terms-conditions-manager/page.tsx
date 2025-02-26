import TermsConditionsManagerListTable from '@/components/apps/ict-advisory-system/terms-conditions-manager/components-terms-conditions-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 약관관리',
};

const TermsConditionsManagerList = () => {
    return <TermsConditionsManagerListTable />;
};

export default TermsConditionsManagerList;
