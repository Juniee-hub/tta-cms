import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: '과제번호', label: '과제번호', width: 'w-full', className: `text-center` },
        { key: '초안번호', label: '초안번호', width: 'w-full', className: `text-center` },
        { key: '표준번호', label: '표준번호', width: 'w-full', className: `text-center` },
        { key: '표준명', label: '표준명', width: 'w-full', className: `text-center` },
        { key: '제개정일', label: '제개정일', width: 'w-full', className: `text-center` },
        { key: '제개정여부', label: '제개정여부', width: 'w-full', className: `text-center` },
        { key: '폐지여부', label: '폐지여부', width: 'w-full', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-full', className: `text-center` },
        { key: '준용표준', label: '준용표준', width: 'w-full', className: `text-center` },
        { key: '분야', label: '분야', width: 'w-full', className: `text-center` },
        { key: '분류코드(A)', label: '분류코드(A)', width: 'w-full', className: `text-center` },
        { key: '분류코드(S)', label: '분류코드(S)', width: 'w-full', className: `text-center` },
    ];
    const TITLE = `표준목록(단체)`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle>{TITLE}</SectionTitle>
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
