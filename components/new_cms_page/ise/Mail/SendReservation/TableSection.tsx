'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISE } from '@/constants/routes';

const baseMockData = {
    id: '00',
    sendForm: '발송폼명',
    title: '제목명',
    email: '이메일',
    sendDate: 'YYYY-MM-DD HH:MM:SS',
    status: '발송실패',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `00${i}`,
    status: i === 0 ? '발송대기' : i === 2 ? '발송완료' : '발송실패',
}));

interface Props {
    totalCount: number;
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'sendForm', label: '발송폼', width: 'flex-[1_0_0]' },
    { key: 'title', label: '제목', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'sendDate', label: '발송일', width: 'flex-[1_0_0]' },
    { key: 'custom', label: '처리상태', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount }: Props) => {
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISE.MAIL.SEND_RESERVATION_MANAGEMENT}/${data.id}`}>
                            <p className={`${data.status === '발송실패' ? 'text-[#D63D4A]' : data.status === '발송완료' ? 'text-[#0B50D0]' : 'text-[#1E2124]'}`}>{data.status}</p>
                        </TableRowCell>
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
