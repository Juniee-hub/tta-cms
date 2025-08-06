import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '0',
    committeeType: 'JTC2',
    specializedCommitteeType: 'SC1',
    name: '회의명',
    date: 'YYYY-MM-DD - \n HH:MM:SS',
    type: '',
    place: '회의장소명',
    totalParticipant: 'n명',
    state: '',
    createdAt: 'YYYY-MM-DD - \n HH:MM:SS',
};

const mockTypeData = ['대면', '원격', '서면', '대면', '원격', '서면', '대면', '원격', '서면', '대면'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    type: mockTypeData[i],
    state: i === mockTypeData.length - 1 ? '미사용' : '사용',
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'committeeType', label: '위원회 구분', width: 'flex-[1_0_0]' },
    { key: 'specializedCommitteeType', label: '전문위원회', width: 'flex-[1_0_0]' },
    { key: 'name', label: '회의명', width: 'flex-[1_0_0]' },
    { key: 'date', label: '회의기간', width: 'flex-[1_0_0]' },
    { key: 'type', label: '회의형태', width: 'flex-[1_0_0]' },
    { key: 'place', label: '회의장소', width: 'flex-[1_0_0]' },
    { key: 'totalParticipant', label: '총 참여인원', width: 'flex-[1_0_0]' },
    { key: 'state', label: '사용여부', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<ExcelIcon />} width="w-[120px]" fontWeight="bold">
                        엑셀 저장
                    </Button>
                </div>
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.SPECIALIZED_COMMITTEE}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
