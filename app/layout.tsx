import ProviderComponent from '@/components/layouts/provider-component';
import 'react-perfect-scrollbar/dist/css/styles.css';
import '@mantine/core/styles.layer.css';
import 'mantine-datatable/styles.layer.css';
import '../styles/tailwind.css';
import { Metadata } from 'next';
// import { Nunito } from 'next/font/google';
import { Toaster } from '@/components/ui/toaster';
import Script from 'next/script';

export const metadata: Metadata = {
    title: {
        template: '%s',
        default: '',
    },
};
// const nunito = Nunito({
//     weight: ['400', '500', '600', '700', '800'],
//     subsets: ['latin'],
//     display: 'swap',
//     variable: '--font-nunito',
// });

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <head>
                <link rel="stylesheet" as="style" crossOrigin="anonymous" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-gov-dynamic-subset.min.css" />
                <Script src="/cms/lib/webviewer.min.js" />
                <Script src="/cms/dext5editor/js/dext5editor.js" />
                {/* <Script src="/cms/dext5editor/plugin/nexacro/21/dext5editor.nexacro21.js" /> */}
            </head>
            <body>
                <ProviderComponent>{children}</ProviderComponent>
                <Toaster />
            </body>
        </html>
    );
}
