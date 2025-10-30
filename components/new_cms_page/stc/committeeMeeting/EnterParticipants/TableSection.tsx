import { TableContainer } from '@/components/new_cms/stc/container';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: '회의번호', label: '회의번호', width: 'w-[150px]', className: `text-center` },
        { key: '차수', label: '차수', width: 'w-[120px]', className: `text-center` },
        { key: '회의기간', label: '회의기간', width: 'w-[596px]', className: `text-center` },
        { key: '회의종류', label: '회의종류', width: 'w-[150px]', className: `text-center` },
        { key: '참석자수 (참석/총원)', label: '참석자수 (참석/총원)', width: 'w-[210px]', className: `text-center` },
        { key: '회의장소', label: '회의장소', width: 'w-full', className: `text-center` },
    ];

    return (
        <>
            <TableContainer
                variant="titleTop"
                totalCount={totalCount}
                columns={columns.map((column) => {
                    return (
                        <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                            {column.label}
                        </TitleTopHeadTableCell>
                    );
                })}
                rows={mockData.map((data, idx) => {
                    return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} onClick={data?.onClick} />;
                })}
            />
        </>
    );
};

export default TableSection;
