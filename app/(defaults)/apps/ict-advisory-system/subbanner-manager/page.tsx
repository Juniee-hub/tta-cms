import SubbannerManagerListTable from '@/components/apps/ict-advisory-system/subbanner-manager/components-subbanner-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 서브배너관리',
};

const SubbannerManagerList = () => {
    return <SubbannerManagerListTable />;
};

export default SubbannerManagerList;
