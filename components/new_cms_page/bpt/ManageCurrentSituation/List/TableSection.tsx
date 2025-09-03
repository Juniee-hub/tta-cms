import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        idx: '00',
        linkText: { data: '(주)삼성전자', link: '/bpt/manage/current-situation/detail' },
        url: 'https:tta.or.kr/tta/index.do',
        representative: '홍길동',
        liaisonPractitioner: '고길동',
        phone: '01012345678',
        email: 'test@test.com',
        participationClassification: '정회원',
        companyClassification: '일반업체',
        accountNumber: '00',
        datePaymentMembershipFees: 'YYYY-MM-DD',
        termOfValidity: 'YYYY-MM-DD',
        status: '승인',
    },
];
const columns = [
    { key: 'idx', label: 'No.', width: 'w-[60px]' },
    { key: 'linkText', label: '업체명', width: 'w-full', className: 'text-center' },
    // { key: 'url', label: '경로', width: 'w-full', className: 'text-center' },
    // { key: 'representative', label: '대표자', width: 'w-full', className: 'text-center' },
    { key: 'liaisonPractitioner', label: '연락실무자', width: 'w-full', className: 'text-center' },
    { key: 'phone', label: '전화번호', width: 'w-full', className: 'text-center' },
    // { key: 'email', label: 'E-mail', width: 'w-full', className: 'text-center' },
    { key: 'participationClassification', label: '참가구분', width: 'w-full', className: 'text-center' },
    { key: 'companyClassification', label: '업체구분', width: 'w-full', className: 'text-center' },
    { key: 'accountNumber', label: '구좌수', width: 'w-full', className: 'text-center' },
    { key: 'datePaymentMembershipFees', label: '회비납입일', width: 'w-full', className: 'text-center' },
    { key: 'status', label: '상태', width: 'w-full', className: 'text-center' },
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
                    {listData.map((data, idx) => (
                        <TableRowCell
                            key={data.id}
                            className="wrap-break-word whitespace-normal break-words text-center"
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
