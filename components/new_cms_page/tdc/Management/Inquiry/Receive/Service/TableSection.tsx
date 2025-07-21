import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import { TDC } from '@/constants/routes';

const baseMockData = {
    id: '00',
    certifiedTitle: '',
    writer: '작성자명',
    registerDate: '2025-03-25',
};

const mockDataTitles = [
    '가격 견적 요청서 용어제안',
    '가공 폐쇄 시스템 용어제안',
    '인공지능 반도체 용어제안',
    '데이터 주권 용어제안',
    '가격 견적 요청서 용어제안',
    '가공 폐쇄 시스템 용어제안',
    '인공지능 반도체 용어제안',
    '데이터 주권 용어제안',
    '인공지능 반도체 용어제안',
    '데이터 주권 용어제안',
];

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseMockData,
    certifiedTitle: mockDataTitles[i],
    id: `0${i}`,
}));

const columns = [
    { key: 'id', label: 'No', width: 'w-[100px]' },
    { key: 'certifiedTitle', label: '제목', width: 'w-full' },
    { key: 'writer', label: '작성자', width: 'w-[200px]' },
    { key: 'registerDate', label: '등록일', width: 'w-[300px]' },
];

interface Props {
    totalCount: number;
}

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
                        <TableRowCell key={data.id} data={data} columns={columns} redirectUrl={`${TDC.MANAGEMENT.INQUIRY.RECEIVE.SERVICE}/${data.id}`} />
                    ))}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
