import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { TDC } from '@/constants/routes';
import { TapType } from '.';

interface Props {
    totalCount: number;
    currentTap: TapType;
}

const baseMockData = {
    id: '0',
    number: 41,
    category: '접수확인',
    title: '제목명',
    receiver: '이메일',
    sendDate: 'YYY-MM-DD HH:MM:SS',
};

const mockDataCategory = ['접수확인', '서비스 사용법 문의', '수정 문의', '공지사항 문의', '용어 제안', '승인', '승인', '승인', '반려', '반려'];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    id: `0${i}`,
    category: mockDataCategory[i],
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'number', label: '번호', width: 'w-[100px]' },
    { key: 'category', label: '카테고리', width: 'w-[200px]' },
    { key: 'title', label: '제목', width: 'w-full' },
    { key: 'receiver', label: '수신인', width: 'w-[440px]' },
    { key: 'sendDate', label: '발신일', width: 'w-[300px]' },
];

const TableSection = ({ totalCount, currentTap }: Props) => {
    const categoryValues = {
        전체: mockData,
        접수확인: mockData.filter((data) => data.category === '접수확인'),
        문의답변: mockData.filter((data) => ['서비스 사용법 문의', '용어 제안', '수정 문의', '공지사항 문의'].includes(data.category)),
        신청결과: mockData.filter((data) => ['승인', '반려'].includes(data.category)),
    };

    const filteredData = categoryValues[currentTap];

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
                    {filteredData.map((data) => (
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${TDC.MANAGEMENT.INQUIRY.SEND}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
