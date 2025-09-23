import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: '성명', label: '성명', width: 'w-[100px]', className: `text-center` },
        { key: '상태', label: '상태', width: 'w-[110px]', className: `text-center` },
        { key: '직위', label: '직위', width: 'w-[80px]', className: `text-center` },
        { key: '업체명', label: '업체명', width: 'w-[120px]', className: `text-center` },
        { key: '부서명', label: '부서명', width: 'w-[120px]', className: `text-center` },
        { key: 'Email', label: 'Email', width: 'w-[162.5px]', className: `text-center` },
        { key: '전화번호', label: '전화번호', width: 'w-[162.5px]', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-[90px]', className: `text-center` },
        { key: '위원회직책', label: '위원회직책', width: 'w-[100px]', className: `text-center` },
        { key: '1년 위원회회의 개최수', label: '1년 위원회\n회의 개최수', width: 'w-[120px]', className: `text-center` },
        { key: '참석률', label: '참석률', width: 'w-[70px]', className: `text-center` },
        { key: '추천일', label: '추천일', width: 'w-[162.5px]', className: `text-center` },
        { key: '퇴임/해임일', label: '퇴임/해임일', width: 'w-[120px]', className: `text-center` },
    ];
    const TITLE = `사업참가자별 위원 명단`;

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
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="!px-[6px]" />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
