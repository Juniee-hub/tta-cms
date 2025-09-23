import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[80px]', className: `text-center` },
        { key: '분야', label: '분야', width: 'w-[80px]', className: `text-center` },
        { key: '표준번호', label: '표준번호', width: 'w-full', className: `text-center` },
        { key: '채택일', label: '채택일', width: 'w-full', className: `text-center` },
        { key: '국문명', label: '국문명', width: 'w-full', className: `text-center` },
        { key: '국문요약', label: '국문요약', width: 'w-full', className: `text-center` },
        { key: '영문명', label: '영문명', width: 'w-full', className: `text-center` },
        { key: '영문요약', label: '영문요약', width: 'w-full', className: `text-center` },
    ];
    const TITLE = `국영문요약목록`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle button={<p className="text-right text-[15px]  font-medium text-[#6d7882]">기간 : YYYY-MM-DD ~ YYYY-MM-DD</p>}>{TITLE}</SectionTitle>
            <table className="w-full table-fixed">
                <thead className="h-[48px] max-h-[48px] border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width} className="!px-[8px] !py-[12.5px]">
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="!px-[6px] " />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
