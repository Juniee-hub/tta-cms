import ComponentsCorporateManager from '@/components/apps/ict-advisory-system/manage-member/corporate-manager/components-corporate-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const CorporateManager = () => {
    return <ComponentsCorporateManager />;
};

export default CorporateManager;
