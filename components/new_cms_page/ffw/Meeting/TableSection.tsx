import Button from '@/components/ui/new-cms/Button';
import NewCmsIconCalendar from '@/components/icon/new_cms/icon-calendar';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '00',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '01',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '02',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '03',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '04',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '05',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '06',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '07',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '08',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
    {
        id: '09',
        title: '회의명',
        date: '2025.06.01 05:00 ~ 18:00',
        place: '회의장소 명',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'title', label: '회의명', width: 'w-full' },
    { key: 'date', label: '회의기간', width: 'w-[400px]' },
    { key: 'place', label: '회의장소', width: 'w-[300px]' },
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
                <Button leftIcon={<NewCmsIconCalendar className="text-[#256EF4]" />} width="w-[164px]" fontWeight="bold">
                    캘린더로 보기
                </Button>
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
                            redirectUrl={`/meeting/${data.id}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
