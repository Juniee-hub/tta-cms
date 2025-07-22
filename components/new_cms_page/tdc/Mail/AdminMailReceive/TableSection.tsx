import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { TDC } from '@/constants/routes';

const baseMockData = {
    id: '0',
    name: '이름',
    email: '이메일',
    registerDate: '2024-03-25',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
}));

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]' },
        { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
        { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
        { key: 'registerDate', label: '신청일', width: 'flex-[1_0_0]' },
    ];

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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${TDC.MAIL.ADMIN_MAIL_RECEIVE}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
