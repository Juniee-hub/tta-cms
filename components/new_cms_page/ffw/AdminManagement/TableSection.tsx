import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '00',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '01',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '02',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '03',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '04',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '05',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '06',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '07',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '08',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
    {
        id: '09',
        userId: 'test_id123',
        name: '홍길동',
        affiliation: '한국정보통신기술협회',
        mail: 'test_id123@tta.co.kr',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[100px]' },
    { key: 'userId', label: '아이디', width: 'w-[300px]' },
    { key: 'name', label: '이름', width: 'w-[300px]' },
    { key: 'affiliation', label: '소속', width: 'w-1/2' },
    { key: 'mail', label: 'E-mail', width: 'w-1/2' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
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
                    {listData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                            isUnClickable
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
