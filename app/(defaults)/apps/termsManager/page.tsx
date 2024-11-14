import TermsManagerListTable from '@/components/apps/termsManager/components-apps-termsManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Terms Manager List',
};

const TermsManagerList = () => {
    return <TermsManagerListTable />;
};

export default TermsManagerList;
