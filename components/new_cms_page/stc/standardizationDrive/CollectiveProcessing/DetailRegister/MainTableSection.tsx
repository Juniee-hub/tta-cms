'use client';

import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

export default function MainTableSection() {
    const fakeFile = {
        name: 'example.pdf',
        url: 'https://example.com/files/example.pdf',
        type: 'application/pdf',
        size: 1024,
    };

    const columns = [
        { key: 'num', label: '초안번호', width: 'w-full', className: `text-center` },
        { key: 'contacter', label: '연락책임자', width: 'w-full', className: `text-center` },
        { key: 'org', label: '관련위원회', width: 'w-full', className: `text-center` },
        { key: 'standardName', label: '제안표준명', width: 'w-full', className: `text-center` },
        { key: 'fileDownload', label: '관련파일', width: 'w-full', className: `text-center` },
    ];

    const mockData = [
        {
            id: 1,
            num: '00000000',
            contacter: `홍길동`,
            standardName: `제안표준명 00`,
            org: `관련위원회`,
            fileDownload: { file: fakeFile },
        },
    ];

    const styles = { ctn: `w-[750px] shrink-0`, tableBorder: `border-t-[1px] border-t-[#131416]` };
    return (
        <div className={styles.ctn}>
            <div className={styles.tableBorder}>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => {
                                return (
                                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {mockData.map((data, idx) => {
                            return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
