import FAQListTable from '@/components/apps/ict-advisory-system/FAQ/components-faq';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQ List',
};

const FAQList = () => {
    return <FAQListTable />;
};

export default FAQList;
