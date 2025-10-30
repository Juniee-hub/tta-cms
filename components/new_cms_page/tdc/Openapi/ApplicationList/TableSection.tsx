'use client';

import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { usePathname } from 'next/navigation';
import { TapType } from '.';

const baseMockData = {
    id: '00',
    state: '',
    name: '이름',
    user_id: '아이디',
    register_date: 'YYYY-MM-DD',
};

const states = ['대기', '승인', '반려', '대기', '승인', '반려', '대기', ' 승인', '반려', '대기'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    state: states[i],
    id: `0${i}`,
}));

const columns = [
    { key: 'idx', label: 'No', width: 'w-[120px]' },
    { key: 'state', label: '신청 상태', width: 'flex-[1_0_0]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'register_date', label: '신청일', width: 'flex-[1_0_0]' },
];

interface Props {
    totalCount: number;
    currentTap: TapType;
    listData?: any;
}

const TableSection = ({ totalCount, currentTap, listData = mockData }: Props) => {
    const path = usePathname();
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
                    {listData
                        .filter((data) => currentTap === '전체' || data.state === currentTap)
                        .map((data) => (
                            <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${path}/${data.id}?state=${data.state}`} />
                        ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
