import MajorEventListTable from '@/components/apps/ict-advisory-system/events/components-events';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'ICT자문 - 행사 일정 관리',
};

const FAQList = () => {
    return <MajorEventListTable />;
};

export default FAQList;
