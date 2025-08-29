import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '000',
        link: { link: `/bpt/manage/payment-management/detail`, data: `㈜테스트컴퍼니` },
        participationClassification: '정회원',
        datePaymentMembershipFee: 'YYYY-MM-DD',
        termOfValidity: 'YYYY-MM-DD',
        accountNumber: '00',
    },
];
const columns = [
    { key: 'id', label: 'No.', width: 'w-[180px]' },
    { key: 'link', label: '업체명', width: 'w-full' },
    { key: 'participationClassification', label: '참가구분', width: 'w-[180px]' },
    { key: 'datePaymentMembershipFee', label: '회비납입일', width: 'w-[180px]' },
    { key: 'termOfValidity', label: '유효기간', width: 'w-[180px]' },
    { key: 'accountNumber', label: '구좌수', width: 'w-[180px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData?: any[];
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData }: Props) => {
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column, idx) => (
                            <TableHeaderCell key={column.key + idx} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data, idx) => (
                        <TableRowCell
                            key={data.id + idx}
                            data={data}
                            isSelected={selectedRows.includes(data.id)}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            columns={columns}
                        />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
