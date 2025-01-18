import RejectionManagerListTable from '@/components/apps/ict-advisory-system/rejection-manager/components-rejectio-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Rejection Manager List',
};

const RejectionManagerList = () => {
    return <RejectionManagerListTable />;
};

export default RejectionManagerList;
