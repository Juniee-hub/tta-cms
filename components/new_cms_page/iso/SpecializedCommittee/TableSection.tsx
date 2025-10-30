import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ISO } from '@/constants/routes';
import { ExpertCommitteeItem } from './api';
import TableEmpty from '@/components/TableEmpty';

interface Props {
    expertCommitteeList: ExpertCommitteeItem[];
    totalCount: number;
    loading?: boolean;
}

// 상태 값을 한글로 변환
const formatStatus = (status: string) => {
    const statusMap: Record<string, string> = {
        'A': '운영',
        'B': '정지',
        'C': '폐지',
    };
    return statusMap[status] || status;
};

// 폐지일 포맷팅 (없으면 '-' 표시)
const formatExpiredDate = (date: string) => {
    return date && date !== '' ? date : '-';
};

const columns = [
    { key: 'no', label: 'No', width: 'w-[180px]' },
    { key: 'cmtName', label: 'TC/SC', width: 'flex-[1_0_0]' },
    { key: 'countryCode1Name', label: '간사', width: 'flex-[1_0_0]' },
    { key: 'countryCode2Name', label: '의장', width: 'flex-[1_0_0]' },
    { key: 'nameArr', label: '대표 전문위원', width: 'flex-[1_0_0]' },
    { key: 'regDate', label: '생성일', width: 'flex-[1_0_0]' },
    { key: 'expiredDate', label: '폐지일', width: 'flex-[1_0_0]' },
    { key: 'status', label: '처리상태', width: 'flex-[1_0_0]' },
    { key: 'sort', label: '순서', width: 'flex-[1_0_0]' },
];

const TableSection = ({ expertCommitteeList, totalCount, loading }: Props) => {
    // 로딩 중일 때
    if (loading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex self-stretch text-[15px]">
                    <h3 className="font-medium text-[#6D7882]">
                        총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                    </h3>
                </div>
                <div className="flex h-[400px] items-center justify-center">
                    <span className="text-gray-500">로딩 중...</span>
                </div>
            </section>
        );
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex self-stretch text-[15px]">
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
                    {expertCommitteeList.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length}>
                                <TableEmpty />
                            </td>
                        </tr>
                    ) : (
                        expertCommitteeList.map((data) => {
                            // 데이터 포맷팅
                            const formattedData = {
                                ...data,
                                id: data.no.toString(), // TableRowCell에서 필요한 id 추가
                                status: formatStatus(data.status),
                                expiredDate: formatExpiredDate(data.expiredDate),
                            };
                            return (
                                <TableRowCell 
                                    key={data.no} 
                                    data={formattedData} 
                                    columns={columns} 
                                    redirectUrl={`${ISO.SPECIALIZED_COMMITTEE}/${data.no}`} 
                                />
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
