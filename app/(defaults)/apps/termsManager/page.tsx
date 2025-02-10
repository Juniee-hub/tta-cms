import TermsManagerListTable from '@/components/apps/termsManager/components-apps-termsManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 약관 관리',
};

const TermsManagerList = () => {
    return <TermsManagerListTable />;
};

export default TermsManagerList;
