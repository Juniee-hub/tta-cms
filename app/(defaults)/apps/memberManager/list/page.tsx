import MemberManagerListTable from '@/components/apps/memberManager/components-apps-memberManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Menber Manager List',
};

const MemberManagerList = () => {
    return <MemberManagerListTable />;
};

export default MemberManagerList;
