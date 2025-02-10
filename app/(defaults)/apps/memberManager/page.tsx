import MemberManagerListTable from '@/components/apps/memberManager/components-apps-memberManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 회원 관리',
};

const MemberManagerList = () => {
    return <MemberManagerListTable />;
};

export default MemberManagerList;
