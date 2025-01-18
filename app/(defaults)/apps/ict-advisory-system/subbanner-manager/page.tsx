import SubbannerManagerListTable from '@/components/apps/ict-advisory-system/subbanner-manager/components-subbanner-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Statistical Manager List',
};

const SubbannerManagerList = () => {
    return <SubbannerManagerListTable />;
};

export default SubbannerManagerList;
