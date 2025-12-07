'use client';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    choanData?: any;
    isLoading?: boolean;
}

export default function MainTableSection({ choanData, isLoading }: Props) {
    const columns = [
        { key: 'num', label: '초안번호', width: 'w-full', className: `text-center` },
        { key: 'contacter', label: '연락책임자', width: 'w-full', className: `text-center` },
        { key: 'org', label: '관련위원회', width: 'w-full', className: `text-center` },
        { key: 'standardName', label: '제안표준명', width: 'w-full', className: `text-center` },
        { key: 'fileDownload', label: '관련파일', width: 'w-full', className: `text-center` },
    ];

    const tableData = choanData ? [
        {
            id: 1,
            num: choanData.taskNo || choanData.choanNo || '',
            contacter: choanData.userName || '',
            standardName: choanData.taskName || '',
            org: choanData.dealingName || '',
            fileDownload: choanData.fileUrl || choanData.fileName ? {
                file: {
                    name: choanData.fileName || 'file.pdf',
                    url: choanData.fileUrl || ''
                }
            } : undefined,
        },
    ] : [];

    const styles = { ctn: `w-[750px] shrink-0`, tableBorder: `border-t-[1px] border-t-[#131416]` };

    if (isLoading) {
        return (
            <div className={styles.ctn}>
                <div className="flex justify-center items-center py-8">
                    <div>로딩 중...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.ctn}>
            <div className={styles.tableBorder}>
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] ">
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
                        {tableData.length > 0 ? (
                            tableData.map((data, idx) => {
                                return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                            })
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center py-8">
                                    데이터가 없습니다.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
