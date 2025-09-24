import { useRouter } from 'next/navigation';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const router = useRouter();
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]' },
        { key: '제목', label: '제목', width: 'w-[500px]', className: `text-left` },
        { key: '작성자 ID', label: '작성자 ID', width: 'w-[160px]' },
        { key: '작성자명', label: '작성자명', width: 'w-[140px]' },
        { key: '등록일', label: '등록일', width: 'w-[160px]' },
        { key: 'file', label: '첨부파일', width: 'w-[140px]' },
        { key: '다운로드 수', label: '다운로드 수', width: 'w-[140px]' },
        { key: '표출여부', label: '표출여부', width: 'w-[100px]', className: `text-center` },
        { key: 'manageReply', label: '관리', width: 'w-[180px]', className: `text-center` },
    ];

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
