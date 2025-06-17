import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { THREE_GPP } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '예정',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '01',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '진행',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '02',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '종료',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '03',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '취소',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '04',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '예정',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '05',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '진행',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '06',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '종료',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '07',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '취소',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '08',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '예정',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
    {
        id: '09',
        count: 'n회차',
        agenda: '회의안건명',
        meetingDate: 'YYYY-MM-DD HH:MM ~ YYYY-MM-DD HH:MM',
        place: '회의장소명',
        state: '진행',
        registerDate: 'YYYY-MM-DD HH:MM:SS',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'count', label: '회차', width: 'w-[100px]' },
    { key: 'agenda', label: '회의안건명', width: 'flex-[1_0_0]' },
    { key: 'meetingDate', label: '회의기간', width: 'flex-[1_0_0]' },
    { key: 'place', label: '회의장소명', width: 'w-[260px]' },
    { key: 'state', label: '상태', width: 'w-[100px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[220px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount }: Props) => {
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
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            redirectUrl={`${THREE_GPP.FFG.COMMITTEE_MEETING}/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
