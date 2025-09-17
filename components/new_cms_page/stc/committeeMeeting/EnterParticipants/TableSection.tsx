import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';

interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'linkText', label: '회의번호', width: 'w-[150px]', className: `text-center` },
        { key: '차수', label: '차수', width: 'w-[120px]', className: `text-center` },
        { key: '회의기간', label: '회의기간', width: 'w-[596px]', className: `text-center` },
        { key: '회의종류', label: '회의종류', width: 'w-[150px]', className: `text-center` },
        { key: '참석자수 (참석/총원)', label: '참석자수 (참석/총원)', width: 'w-[210px]', className: `text-center` },
        { key: '회의장소', label: '회의장소', width: 'w-full', className: `text-center` },
    ];

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561]">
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
