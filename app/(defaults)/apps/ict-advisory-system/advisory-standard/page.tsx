import AdvisoryStandard from '@/components/apps/ict-advisory-system/advisory-standard/advisory-standard';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT Advisory Standard',
};

const AdvisoryStandardTab = () => {
    return <AdvisoryStandard />;
};

export default AdvisoryStandardTab;
