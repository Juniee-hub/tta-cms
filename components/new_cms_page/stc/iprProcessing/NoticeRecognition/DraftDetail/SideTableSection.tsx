'use client';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import FileDownload from '@/components/new_cms/common/form/FileDownload';

export default function SideTableSection() {
    const TITLE = `과제채택(YYYY-MM-DD)`;
    const styles = { ctn: `w-[508px] h-auto self-start  flex flex-col bg-white p-5 rounded-[10px] shadow-lg` };

    const TableSection = () => {
        const TABLE_DATA = [
            {
                title: { width: 'w-[158px]', title: `처리단계`, className: `font-semibold` },
                content: <DataContent>표준공고</DataContent>,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px]', title: `입력일`, className: `font-semibold` },
                content: <DataContent>YYYY-MM-DD</DataContent>,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px]', title: `추진처리일`, className: `font-semibold` },
                content: <DataContent>YYYY-MM-DD</DataContent>,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px]', title: `관련회의명`, className: `font-semibold` },
                content: <DataContent>제000차 표준총회 회의</DataContent>,
                contentClassName: `p-2.5`,
            },

            {
                title: { width: 'w-[158px]', title: `주요추진내역/결과`, className: `font-semibold` },
                content: <DataContent></DataContent>,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px] shrink-0 min-w-[158px]', title: `초안파일`, className: `font-semibold` },
                content: <FileDownload file={new File(['Hello World'], '첨부된 초안파일.pdf', { type: 'application/pdf' })} />,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px]', title: `최종파일`, className: `font-semibold` },
                content: <DataContent></DataContent>,
                contentClassName: `p-2.5`,
            },
            {
                title: { width: 'w-[158px]', title: `관련문서`, className: `font-semibold` },
                content: <FileDownload file={new File(['Hello World'], '첨부된 초안파일.pdf', { type: 'application/pdf' })} />,
                contentClassName: `p-2.5`,
            },
        ];

        return <TitleLeftTable data={TABLE_DATA} variant="blue" className="h-auto" />;
    };
    return (
        <div className={styles.ctn}>
            <SectionTitle>{TITLE}</SectionTitle>
            <TableSection />
        </div>
    );
}
