import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: '과제번호', label: '과제번호', width: 'w-[90px]', className: `text-center` },
        { key: '초안번호', label: '초안번호', width: 'w-[100px]', className: `text-center` },
        { key: '표준초안명(국문)', label: '표준초안명\n(국문)', width: 'w-[110x]', className: `text-center` },
        { key: '과제제안기관', label: '과제제안기관', width: 'w-[160px]', className: `text-center` },
        { key: '관련국제표준', label: '관련국제표준', width: 'w-[160px]', className: `text-center` },
        { key: '국/영문', label: '국/영문', width: 'w-[100px]', className: `text-center` },
        { key: '제/개정/폐지', label: '제/개정/폐지', width: 'w-[100px]', className: `text-center` },
        { key: 'IPR여부', label: 'IPR여부', width: 'w-[100px]', className: `text-center` },
        { key: '기술위', label: '기술위', width: 'w-[100px]', className: `text-center` },
        { key: '담당PG코드', label: '담당PG코드', width: 'w-[130px]', className: `text-center` },
        { key: '담당PG명', label: '담당PG명', width: 'w-[160px]', className: `text-center` },
        { key: '과제추진현황', label: '과제추진현황', width: 'w-[110px]', className: `text-center` },
        { key: '과제추진일', label: '과제추진일', width: 'w-[100px]', className: `text-center` },
    ];
    const TITLE = `위원회(PG)별 표준화과제 추진현황`;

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
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="!px-[6px] !py-[4px]" />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
