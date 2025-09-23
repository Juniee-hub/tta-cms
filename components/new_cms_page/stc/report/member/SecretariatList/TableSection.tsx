import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[80px]', className: `text-center` },
        { key: '위원회명', label: '위원회명', width: 'w-[300px]', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-[300px]', className: `text-center` },
        { key: '담당자1', label: '담당자1', width: 'w-[300px]', className: `text-center` },
        { key: '담당자2', label: '담당자2', width: 'w-[300px]', className: `text-center` },
        { key: '담당자3', label: '담당자3', width: 'w-[300px]', className: `text-center` },
    ];
    const TITLE = `위원회별 사무국 명단`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <table className="w-full table-fixed">
                <thead className="h-[48px] max-h-[48px] border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width} className="!px-[8px] !py-0">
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
