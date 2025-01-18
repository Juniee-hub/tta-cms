import ComponentsCorporateManager from '@/components/apps/ict-advisory-system/advisory-system/corporate-manager/components-corporate-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Top Manager List',
};

const CorporateManager = () => {
    return <ComponentsCorporateManager />;
};

export default CorporateManager;
