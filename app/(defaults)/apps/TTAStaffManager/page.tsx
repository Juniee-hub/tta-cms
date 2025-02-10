import TTAStaffManagerListTable from '@/components/apps/TTAStaffManager/components-apps-TTAStaffManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - TTA 직원 관리',
};

const TTAStaffManagerList = () => {
    return <TTAStaffManagerListTable />;
};

export default TTAStaffManagerList;
