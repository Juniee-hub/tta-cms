import TreeMenu from '@/components/apps/menuManager/components-apps-MenuManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 메뉴 관리',
};

const MenuManagerList = () => {
    return <TreeMenu />;
};

export default MenuManagerList;
