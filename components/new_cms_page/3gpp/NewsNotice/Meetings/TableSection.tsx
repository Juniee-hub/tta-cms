import NewCmsIconCalendar from '@/components/icon/new_cms/icon-calendar';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import { THREE_GPP } from '@/constants/routes';

const mockData = [
    {
        id: '00',
        state: '예정',
        workingGroup: 'SA',
        classification: 'Face to Face',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '01',
        state: '진행중',
        workingGroup: 'SA',
        classification: 'Online',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '02',
        state: '종료',
        workingGroup: 'SA',
        classification: 'Face to Face',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '03',
        state: '취소',
        workingGroup: 'SA',
        classification: 'Online',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '04',
        state: '예정',
        workingGroup: 'SA',
        classification: 'Face to Face',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '05',
        state: '진행중',
        workingGroup: 'SA',
        classification: 'Online',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '06',
        state: '종료',
        workingGroup: 'SA',
        classification: 'Face to Face',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '07',
        state: '취소',
        workingGroup: 'SA',
        classification: 'Online',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '08',
        state: '예정',
        workingGroup: 'SA',
        classification: 'Face to Face',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
    {
        id: '09',
        state: '진행중',
        workingGroup: 'SA',
        classification: 'Online',
        title: '일정명',
        date: 'YYYY-MM-DD HH:MM:SS ~ YYYY-MM-DD HH:MM:SS',
        place: '장소명',
        isHost: '주최',
        registerDate: 'YYYY.MM.DD HH:MM:SS',
    },
];

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'state', label: '상태', width: 'w-[80px]' },
    { key: 'workingGroup', label: '워킹그룹', width: 'w-[80px]' },
    { key: 'classification', label: '구분', width: 'w-[140px]' },
    { key: 'title', label: '제목', width: 'w-[160px]' },
    { key: 'date', label: '일정', width: 'flex-[1_0_0]' },
    { key: 'place', label: '장소', width: 'w-[200px]' },
    { key: 'isHost', label: 'TTA 주최여부', width: 'w-[140px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[240px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    handleCalendarView: () => void;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, handleCalendarView }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <Button leftIcon={<NewCmsIconCalendar className="text-[#256EF4]" />} width="w-[120px]" fontWeight="bold" onClick={handleCalendarView}>
                    캘린더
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
                            redirectUrl={`${THREE_GPP.NEWS_NOTICE.MEETINGS}/${data.id}?classification=${data.classification}`}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
