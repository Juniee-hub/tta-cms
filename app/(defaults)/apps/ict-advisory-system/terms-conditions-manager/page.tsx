import TermsConditionsManagerListTable from '@/components/apps/ict-advisory-system/terms-conditions-manager/components-terms-conditions-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms Conditions Manager List',
};

const TermsConditionsManagerList = () => {
    return <TermsConditionsManagerListTable />;
};

export default TermsConditionsManagerList;
