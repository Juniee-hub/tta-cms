import TreeMenu from '@/components/apps/menuManager/components-apps-MenuManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA CMS',
};

const MenuManagerList = () => {
    return <TreeMenu />;
};

export default MenuManagerList;
