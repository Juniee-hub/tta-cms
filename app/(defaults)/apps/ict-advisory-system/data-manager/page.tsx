import DataManagerListTable from '@/components/apps/ict-advisory-system/data-manager/components-data-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 데이터관리',
};

const DataManagerList = () => {
    return <DataManagerListTable />;
};

export default DataManagerList;
