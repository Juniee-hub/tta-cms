import CodeManagerListTable from '@/components/apps/codeManager/components-apps-codeManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '포탈 - 코드 관리',
};

const CodeManagerList = () => {
    return <CodeManagerListTable />;
};

export default CodeManagerList;
