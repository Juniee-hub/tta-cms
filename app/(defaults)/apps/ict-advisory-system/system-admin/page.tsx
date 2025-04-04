import CodeManagerListTable from '@/components/apps/ict-advisory-system/system-admin/components-system-admin';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 공통코드관리',
};

const CodeManagerList = () => {
    return <CodeManagerListTable />;
};

export default CodeManagerList;
