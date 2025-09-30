import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]' },
        { key: '제목', label: '제목', width: 'w-[500px]', className: `text-left` },
        { key: '작성자 ID', label: '작성자 ID', width: 'w-[160px]' },
        { key: '작성자명', label: '작성자명', width: 'w-[140px]' },
        { key: '등록일', label: '등록일', width: 'w-[160px]' },
        { key: 'file', label: '첨부파일', width: 'w-[140px]' },
        { key: '다운로드 수', label: '다운로드 수', width: 'w-[140px]' },
        { key: '표출여부', label: '표출여부', width: 'w-[100px]', className: `text-center` },
        { key: 'manageReply', label: '관리', width: 'w-[180px]', className: `text-center` },
    ];

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                buttons={<></>}
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={mockData.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                })}
            />
        </>
    );
};

export default TableSection;
