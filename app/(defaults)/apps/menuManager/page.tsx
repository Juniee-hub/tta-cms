import TreeMenu from '@/components/apps/menuManager/components-apps-MenuManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA 컨텐츠 관리 시스템',
};

const MenuManagerList = () => {
    return <TreeMenu />;
};

export default MenuManagerList;
