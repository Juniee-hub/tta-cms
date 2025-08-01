import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';

interface Props {
    totalCount: number;
}

const baseMockData = {
    id: '0',
    name: '이름명',
    user_id: '아이디명',
    email: '이메일',
    affiliation: '소속명',
    position: '직급',
    member_type: '',
    created_at: 'YYYY-MM-DD',
    state: '',
};

const stateList = ['미승인', '반려', '승인', '승인', '승인', '승인', '승인', '승인 ', '승인', '승인'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    member_type: i === 0 ? '대표전문위원' : '전문위원',
    state: stateList[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[180px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'member_type', label: '구분(회원)', width: 'flex-[1_0_0]' },
    { key: 'created_at', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '처리상태', width: 'flex-[1_0_0]' },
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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${ISO.AFFILIATION_CHANGE_REQUEST}/${data.id}?state=${data.state}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
