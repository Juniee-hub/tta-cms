import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { ContributionListItem } from '@/services/iso';

type TableDataType = {
    id: string;
    user_id: string;
    name: string;
    phone: string;
    email: string;
    affiliation: string;
    position: string;
    contributionArticleCount: string;
    contributionArticleName: string;
    contributionArticleFile: string;
    submissionDate: string;
};

interface Props {
    totalCount: number;
    data?: ContributionListItem[];
}

const columns = [
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'user_id', label: '아이디', width: 'flex-[1_0_0]' },
    { key: 'name', label: '위원명', width: 'flex-[1_0_0]' },
    { key: 'phone', label: '연락처', width: 'flex-[1_0_0]' },
    { key: 'email', label: '대표 이메일', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직위', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleCount', label: '기고서 N문서', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleName', label: '기고서명', width: 'flex-[1_0_0]' },
    { key: 'contributionArticleFile', label: '기고서 파일', width: 'flex-[1_0_0]' },
    { key: 'submissionDate', label: '제출일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ totalCount, data = [] }: Props) => {
    // API 데이터를 테이블 형식에 맞게 변환 (API 응답 형식에 맞춤)
    const tableData: TableDataType[] = data.map((item, index) => ({
        id: String(item.no || index + 1),
        user_id: item.rgstId || '-',
        name: item.rgstName || '-',
        phone: item.rgstContact || '-',
        email: item.rgstRepMail || '-',
        affiliation: item.rgstDepartmentKor || '-',
        position: item.rgstJobPosition || '-',
        contributionArticleCount: String(item.ctbOrder || '-'),
        contributionArticleName: item.ctbNameKor || '-',
        contributionArticleFile: '-',
        submissionDate: item.submitDate || '-',
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <h3 className="font-medium text-[#6D7882]">
                총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
            </h3>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>{tableData.length > 0 && tableData.map((data) => <TableRowCell key={data.id} data={data} columns={columns} />)}</tbody>
            </table>
            {tableData.length === 0 && <div className="flex h-16 w-full items-center justify-center border-b border-[#E6E8EA]">등록된 게시물이 없습니다.</div>}
        </section>
    );
};

export default TableSection;
