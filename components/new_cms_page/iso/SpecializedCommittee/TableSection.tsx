import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '0',
    type: '',
    viceSecretary: '미국',
    chairperson: '미국',
    chiefExpert: '대표 전문위원명',
    createdAt: 'YYYY-MM-DD',
    abolishedAt: '',
    state: '',
    order: '',
};

const mockTypeData = ['WG11', 'WG12', 'SC2', 'SC6', 'SC7', 'SC22', 'SC24', 'SC24', 'SC27', 'SC29'];
const mockAbolishedAtData = ['-', '-', '-', '-', '-', '-', '-', '-', 'YYYY-MM-DD', 'YYYY-MM-DD'];
const mockStateData = ['운영', '운영', '운영', '운영', '운영', '운영', '운영', '운영', '정지', '폐지'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    type: mockTypeData[i],
    abolishedAt: mockAbolishedAtData[i],
    state: mockStateData[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[180px]' },
    { key: 'type', label: 'TC/SC', width: 'flex-[1_0_0]' },
    { key: 'viceSecretary', label: '간사', width: 'flex-[1_0_0]' },
    { key: 'chairperson', label: '의장', width: 'flex-[1_0_0]' },
    { key: 'chiefExpert', label: '대표 전문위원', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '생성일', width: 'flex-[1_0_0]' },
    { key: 'abolishedAt', label: '폐지일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'flex-[1_0_0]' },
    { key: 'order', label: '순서', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.SPECIALIZED_COMMITTEE}/${data.id}?state=${data.state}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
