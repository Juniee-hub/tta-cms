import { Metadata } from 'next';

export const metadata: Metadata = {
    title: '용어사전',
};
const Layout = ({ children }: { children: React.ReactNode }) => {
    return <>{children}</>;
};
export default Layout;
