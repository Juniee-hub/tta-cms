import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-full', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-full', className: `text-center` },
        { key: '회의일', label: '회의일', width: 'w-full', className: `text-center` },
        { key: '차수', label: '차수', width: 'w-full', className: `text-center` },
        { key: '회의등록일', label: '회의등록일', width: 'w-full', className: `text-center` },
        { key: '개최안내(No)', label: '개최안내(No)', width: 'w-full', className: `text-center` },
        { key: '회의순서(Ag)', label: '회의순서(Ag)', width: 'w-full', className: `text-center` },
        { key: '회의록(Mn)', label: '회의록(Mn)', width: 'w-full', className: `text-center` },
        { key: '참석자입력', label: '참석자입력', width: 'w-full', className: `text-center` },
    ];
    const TITLE = `PG000 위원회 회의관련 자료 등록 현황`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle button={<p className="text-right text-[15px]  font-medium text-[#6d7882]">기간 : YYYY ~ YYYY</p>}>{TITLE}</SectionTitle>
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
