import RejectionManagerListTable from '@/components/apps/ict-advisory-system/rejection-manager/components-rejection-manager';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 수신거부관리',
};

const RejectionManagerList = () => {
    return <RejectionManagerListTable />;
};

export default RejectionManagerList;
