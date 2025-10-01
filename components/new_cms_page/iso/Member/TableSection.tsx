'use client';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface Props {
    totalCount: number;
    listData: any;
}

const baseMockData = {
    id: '0',
    member_type: '전문위원',
    user_id: '아이디',
    name: '위원명',
    phone: '연락처',
    email: '이메일',
    affiliation: '소속명',
    position: '직위명',
    specialized_committee_type: '전문위원회명',
    affiliated_committee_type: '소속위원회명',
};

const stateList = ['미승인', '반려', '승인', '탈퇴', '정지', '승인', '승인', '승인 ', '승인', '승인'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    state: stateList[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[80px]' },
    { key: 'member_type', label: '구분(회원)', width: 'flex-[1_0_0]' },
    { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
    { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'specialized_committee_type', label: '위원회구분', width: 'flex-[1_0_0]' },
    { key: 'affiliated_committee_type', label: '소속위원회', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount, listData = mockData }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const path = usePathname();

    const onDownload = () => {
        const confirmed = window.confirm('제출 하시겠습니까?');

        if (!confirmed) return;

        return setIsDownloadModalOpen(false);
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <Button width="w-[120px]" fontWeight="bold" leftIcon={<NewCmsIconExcel />} onClick={() => setIsDownloadModalOpen(true)}>
                    엑셀 저장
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
                    {listData.map((data) => (
                        <TableRowCell key={data.uniqId} data={data} columns={columns} redirectUrl={`${path}/${data.uniqId}?state=${data.state}`} />
                    ))}
                </tbody>
            </table>

            <ReasonInputModal type="download" isOpen={isDownloadModalOpen} onClose={() => setIsDownloadModalOpen(false)} onSave={onDownload} />
        </section>
    );
};

export default TableSection;
