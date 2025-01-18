import DataManagerListTable from '@/components/apps/ict-advisory-system/data-manager/components-data-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Data Manager List',
};

const DataManagerList = () => {
    return <DataManagerListTable />;
};

export default DataManagerList;
