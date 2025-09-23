import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: '위원회명', label: '위원회명', width: 'w-[150px]', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-[120px]', className: `text-center` },
        { key: '회의시작일', label: '회의시작일', width: 'w-[150px]', className: `text-center` },
        { key: '회의종료일', label: '회의종료일', width: 'w-[150px]', className: `text-center` },
        { key: '차수', label: '차수', width: 'w-[120px]', className: `text-center` },
        { key: '회의장소', label: '회의장소', width: 'w-[180px]', className: `text-center` },
        { key: '안건', label: '안건', width: 'w-[380px]', className: `text-center` },
        { key: '참여인원/총인원', label: '참여인원/총인원', width: 'w-[150px]', className: `text-center` },
        { key: '참석률', label: '참석률', width: 'w-[120px]', className: `text-center` },
    ];
    const TITLE = `프로젝트그룹 회의 활동 현황`;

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
