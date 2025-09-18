import ArchiveSimulators from '@/components/new_cms_page/3gpp/Archive/Simulators';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '3GPP 5G Simulators',
};
const Page = () => {
    return <ArchiveSimulators />;
};

export default Page;
