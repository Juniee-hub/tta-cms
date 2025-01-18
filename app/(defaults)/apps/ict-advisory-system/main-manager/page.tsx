import MainManagerListTable from '@/components/apps/ict-advisory-system/main-manager/components-main-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Main Manager List',
};

const MainManagerList = () => {
    return <MainManagerListTable />;
};

export default MainManagerList;
