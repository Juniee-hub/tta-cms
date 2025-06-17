import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '00',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '01',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '02',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '03',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '04',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '05',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '06',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '07',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '08',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
    {
        id: '09',
        name: '위원명',
        affiliation: '소속명',
        position: '직위명',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
        remarks: '',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속명', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위명', width: 'flex-[1_0_0]' },
    { key: 'registerDate', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'remarks', label: '비고', width: 'flex-[1_0_0]' },
];

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
