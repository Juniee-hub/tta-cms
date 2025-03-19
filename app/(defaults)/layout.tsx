'use client';
import ContentAnimation from '@/components/layouts/content-animation';
import Footer from '@/components/layouts/footer';
import Header from '@/components/layouts/headerUsing';
// import Header from '@/components/layouts/header';
import MainContainer from '@/components/layouts/main-container';
import Overlay from '@/components/layouts/overlay';
import ScrollToTop from '@/components/layouts/scroll-to-top';
// import Setting from '@/components/layouts/setting';
import Sidebar from '@/components/layouts/sidebar';
import Portals from '@/components/portals';
import { useEffect, useState } from 'react';

export default function DefaultLayout({ children }: { children: React.ReactNode }) {
    const [breadcrumbs, setBreadcrumbs] = useState<string[]>(['']);
    const [activeMenuName, setActiveMenuName] = useState<string>(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('activeMenuName') || '홈 (대시보드)';
        }
        return '홈 (대시보드)';
    });

    useEffect(() => {
        if (activeMenuName) {
            localStorage.setItem('activeMenuName', activeMenuName);
        }
    }, [activeMenuName]);

    return (
        <>
            {/* BEGIN MAIN CONTAINER */}
            <div className="relative">
                <Overlay />
                <ScrollToTop />

                {/* BEGIN APP SETTING LAUNCHER */}
                {/* <Setting /> */}
                {/* END APP SETTING LAUNCHER */}

                <MainContainer>
                    {/* BEGIN SIDEBAR */}
                    <Sidebar setBreadcrumbs={setBreadcrumbs} setActiveMenuName={setActiveMenuName} />
                    {/* END SIDEBAR */}
                    <div className="main-content flex min-h-screen flex-col">
                        {/* BEGIN TOP NAVBAR */}
                        <Header breadcrumbs={breadcrumbs} activeMenuName={activeMenuName} />
                        {/* END TOP NAVBAR */}

                        {/* BEGIN CONTENT AREA */}
                        <ContentAnimation>{children}</ContentAnimation>
                        {/* END CONTENT AREA */}

                        {/* BEGIN FOOTER */}
                        <Footer />
                        {/* END FOOTER */}
                        <Portals />
                    </div>
                </MainContainer>
            </div>
        </>
    );
}
