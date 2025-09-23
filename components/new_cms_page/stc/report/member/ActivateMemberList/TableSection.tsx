import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[80px]', className: `text-center` },
        { key: '성명', label: '성명', width: 'w-[250px]', className: `text-center` },
        { key: '소속기관', label: '소속기관', width: 'w-[250px]', className: `text-center` },
        { key: '부서명', label: '부서명', width: 'w-[250px]', className: `text-center` },
        { key: '직위', label: '직위', width: 'w-[250px]', className: `text-center` },
        { key: '전화번호', label: '전화번호', width: 'w-[250px]', className: `text-center` },
        { key: 'Email', label: 'Email', width: 'w-[250px]', className: `text-center` },
    ];
    const TITLE = `(활동중인) 전체 위원 명단`;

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
