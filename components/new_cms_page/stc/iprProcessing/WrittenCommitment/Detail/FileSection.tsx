'use client';
import { TitleLeftTable } from '@/components/new_cms/stc/table';
import FileDownload from '@/components/new_cms/common/form/FileDownload';

interface Props {
    iprPromiseDetail: any;
}


export default function FileSection({ iprPromiseDetail }: Props) {
    // TODO: 다운로드 로직 추가 필요요
    const TableTop = () => {
        const TABLE_DATA_TOP = [
            {
                title: { width: 'w-[210px]', title: `확약서 원문`, className: `font-semibold` },
                content: <FileDownload name={iprPromiseDetail?.attatch1} file={new File(['Hello World'], '첨부파일.pdf', { type: 'application/pdf' })} />,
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
