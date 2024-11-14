import CodeManagerListTable from '@/components/apps/codeManager/components-apps-codeManager-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Code Manager List',
};

const CodeManagerList = () => {
    return <CodeManagerListTable />;
};

export default CodeManagerList;
