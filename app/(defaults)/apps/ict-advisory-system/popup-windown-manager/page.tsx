import PopupWindownManagerListTable from '@/components/apps/ict-advisory-system/popup-windown-manager/components-popup-windown-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 팝업창관리',
};

const PopupWindownManagerList = () => {
    return <PopupWindownManagerListTable />;
};

export default PopupWindownManagerList;
