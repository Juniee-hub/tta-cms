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
        { key: '과제명', label: '과제명', width: 'w-[110x]', className: `text-center` },
        { key: '초안명', label: '초안명', width: 'w-[110x]', className: `text-center` },
        { key: '담당위(PG)', label: '담당위(PG)', width: 'w-[100px]', className: `text-center` },
        { key: '위원회코드', label: '위원회코드', width: 'w-[90px]', className: `text-center` },
        { key: '진행상태', label: '진행상태', width: 'w-[90px]', className: `text-center` },
        { key: '추진일', label: '추진일', width: 'w-[110px]', className: `text-center` },
        { key: '제안단체', label: '제안단체', width: 'w-[100px]', className: `text-center` },
        { key: '제안자', label: '제안자', width: 'w-[70px]', className: `text-center` },
        { key: '관련국제표준', label: '관련국제표준', width: 'w-[90px]', className: `text-center` },
        { key: '국문/영문', label: '국문/영문', width: 'w-[80px]', className: `text-center` },
        { key: '제/개정', label: '제/개정', width: 'w-[70px]', className: `text-center` },
        { key: '개정/폐지대상표준번호', label: '개정/폐지대상\n표준번호', width: 'w-[100px]', className: `text-center` },
        { key: 'IPR 여부', label: 'IPR 여부', width: 'w-[105px]', className: `text-center` },
        { key: '신속/일반', label: '신속/일반', width: 'w-[105px]', className: `text-center` },
    ];
    const TITLE = `기술위원회별 YYYY년도 표준화 추진 현황`;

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
