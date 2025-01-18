import ConsultScheduleListTable from '@/components/apps/ict-advisory-system/consult-schedule/components-consult-schedule';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Consult Schedule List',
};

const ConsultScheduleList = () => {
    return <ConsultScheduleListTable />;
};

export default ConsultScheduleList;
