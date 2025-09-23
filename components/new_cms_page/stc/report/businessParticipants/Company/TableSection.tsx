import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[150px]', className: `text-center !px-[6px]  ` },
        { key: '회사명', label: '회사명', width: 'w-[100%]', className: `text-left !px-[20px]` },
        { key: 'positions', label: '직책', width: 'w-[100%]', className: `text-center !px-0 !py-0` },
        { key: 'committeeNames', label: '위원회명', width: 'w-[100%]', className: `text-left !px-0 !py-0` },
    ];
    const TITLE = `회사별 참여위원회`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <table className="w-full table-fixed">
                <thead className="h-[48px] max-h-[48px] border-t border-[#052561] ">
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
