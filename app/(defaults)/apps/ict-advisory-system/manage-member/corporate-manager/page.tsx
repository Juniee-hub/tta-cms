import ComponentsCorporateManager from '@/components/apps/ict-advisory-system/manage-member/corporate-manager/components-corporate-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA CMS',
};

const CorporateManager = () => {
    return <ComponentsCorporateManager />;
};

export default CorporateManager;
