import Button from '@/components/ui/new-cms/Button';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const baseData = {
    id: '000',
    adminId: '아이디명',
    name: '이름',
    email: '이메일',
    affiliation: '소속명',
    department: '부서명',
    position: '직위명',
    lastLoginDate: 'YYYY-MM-DD \n HH:MM:SS',
    historyCheck: 'YYYY-MM-DD \n HH:MM:SS',
    BusinessRegistrationNumber: '000-00-00000',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'adminId', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속명', width: 'flex-[1_0_0]' },
    { key: 'department', label: '부서명', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위명', width: 'flex-[1_0_0]' },
    { key: 'lastLoginDate', label: '최근 접속일', width: 'flex-[1_0_0]' },
    // { key: 'historyCheck', label: '이력조회', width: 'flex-[1_0_0]' },
    // { key: 'BusinessRegistrationNumber', label: '사업자등록번호', width: 'flex-[1_0_0]' },
    { key: 'stateChange', label: '상태변경', width: 'w-[132px]' },
];

interface Props {
    totalCount: number;
    listData?: Array<{
        id: string;
        [key: string]: any;
    }>;
}

const TableSection = ({ totalCount, listData }: Props) => {
    // TODO: 실제 사용 중지시 데이터 변경 로직 필요
    const handleStateChange = (id: string) => {
        const confirm = window.confirm('사용중지 하시겠습니까?');
        if (confirm) {
            return;
        }

        return;
    };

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
                    {listData?.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} isUnClickable>
                            <Button width="w-[92px]" fontWeight="bold" variant="red" onClick={() => handleStateChange(data.id)}>
                                사용중지
                            </Button>
                        </TableRowCell>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
