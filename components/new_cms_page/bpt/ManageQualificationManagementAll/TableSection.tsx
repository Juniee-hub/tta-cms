'use client';
import ButtonA from '@/components/new_cms/bpt/button/ButtonA';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';

const mockData = [
    {
        id: '000',
        link: { link: `/bpt/manage/qualification-management/member-company-management`, data: `㈜테스트컴퍼니` },
        url: 'https:tta.or.kr/tta/index.do',
        participationClassification: '정회원',
        qualification: '유효회원(YYYY-MM-DD)',
        datePaymentMembershipFee: 'YYYY-MM-DD',
        // termOfValidity: 'YYYY-MM-DD',
        subscriptionClassification: '-',
    },
];
const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'link', label: '업체명', width: 'w-[180px]', className: `text-left` },
    { key: 'url', label: '업체링크', width: 'w-[300px]' },
    { key: 'participationClassification', label: '참가구분', width: 'w-[100px]' },
    { key: 'qualification', label: '자격', width: 'w-full', className: `text-center` },
    { key: 'datePaymentMembershipFee', label: '회비납입일', width: 'w-[180px]' },
    // { key: 'termOfValidity', label: '유효기간', width: 'w-[180px]' },
    { key: 'subscriptionClassification', label: '가입구분', width: 'w-[140px]' },
];

interface Props {
    selectedRows: string[];
    handleRowSelect: (id: string) => void;
    totalCount: number;
    listData?: any[];
    activeTab: string;
}

const TableSection = ({ selectedRows, handleRowSelect, totalCount, listData = mockData, activeTab }: Props) => {
    const onSaveExcel = () => {
        //TODO: 엑셀 저장 이벤트 추가
    };

    if (activeTab === 'cooperation') {
        columns.filter((column) => column.key !== 'datePaymentMembershipFee');
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <ButtonA onClick={onSaveExcel} text="엑셀 저장" icon={<img src="/cms/assets/icon/EXCEL.svg" alt="excel" />} />
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns
                            .filter((column) => (activeTab !== 'cooperation' ? true : column.key !== 'datePaymentMembershipFee'))
                            .map((column, idx) => (
                                <TableHeaderCell key={column.key + idx} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            ))}
                    </tr>
                </thead>
                <tbody>
                    {listData.map((data, idx) => {
                        return (
                            <TableRowCell
                                key={data.id + idx}
                                data={{ ...data }}
                                isSelected={selectedRows.includes(data.id.toString())}
                                onSelect={(idx: string | number) => handleRowSelect(idx.toString())}
                                columns={columns}
                            />
                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
