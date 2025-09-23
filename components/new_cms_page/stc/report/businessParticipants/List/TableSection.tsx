import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[100px]', className: `text-center` },
        { key: '단체명', label: '단체명', width: 'w-[246px]', className: `text-center` },
        { key: '참가구분', label: '참가구분', width: 'w-[246px]', className: `text-center` },
        { key: '업체구분', label: '업체구분', width: 'w-[246px]', className: `text-center` },
        { key: '상태', label: '상태', width: 'w-[246px]', className: `text-center` },
        { key: '자격정지', label: '자격정지', width: 'w-[246px]', className: `text-center` },
        { key: '구좌수', label: '구좌수', width: 'w-[246px]', className: `text-center` },
    ];
    const TITLE = `사업참가자 명단`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
            <table className="w-full table-fixed">
                <thead className="h-[48px] max-h-[48px] border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width} className="!px-[8px] !py-[10px]">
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
