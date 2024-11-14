import TTAStaffManagerListTable from '@/components/apps/TTAStaffManager/components-apps-TTAStaffManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'TTA Staff Manager List',
};

const TTAStaffManagerList = () => {
    return <TTAStaffManagerListTable />;
};

export default TTAStaffManagerList;
