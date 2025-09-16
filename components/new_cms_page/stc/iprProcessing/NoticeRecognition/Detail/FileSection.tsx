'use client';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import FileDownload from '@/components/new_cms/common/form/FileDownload';

export default function FileSection() {
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            {
                title: { width: 'w-[210px]', title: `확약서 원문`, className: `font-semibold` },
                content: <FileDownload file={new File(['Hello World'], '첨부파일.pdf', { type: 'application/pdf' })} />,
            },
        ];

        return (
            <div className="border-t-[1px] border-t-[#1e2124]">
                <TitleLeftTable data={TABLE_DATA_TOP} variant="blue" />
            </div>
        );
    };

    return <TableTop />;
}
