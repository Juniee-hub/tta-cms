import PopupWindownManagerListTable from '@/components/apps/ict-advisory-system/popup-windown-manager/components-popup-windown-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'FAQ List',
};

const PopupWindownManagerList = () => {
    return <PopupWindownManagerListTable />;
};

export default PopupWindownManagerList;
