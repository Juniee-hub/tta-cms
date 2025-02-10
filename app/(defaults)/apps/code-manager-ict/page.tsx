import CodeManagerICT from '@/components/apps/code-manager-ict/components-apps-code-manager-ict-list';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT전략 - 코드 관리',
};

const CodeManagerICTList = () => {
    return <CodeManagerICT />;
};

export default CodeManagerICTList;
