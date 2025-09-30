import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]' },
        { key: '제목', label: '제목', width: 'w-[880px]', className: `text-left` },
        { key: '등록일', label: '등록일', width: 'w-[300px]' },
        { key: 'file', label: '다운로드', width: 'w-[300px]' },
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
