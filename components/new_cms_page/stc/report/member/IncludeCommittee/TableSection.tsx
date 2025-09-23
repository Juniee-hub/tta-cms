import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No', width: 'w-[50px]', className: `text-center` },
        { key: '위원회명', label: '위원회명', width: 'w-[90px]', className: `text-center` },
        { key: '위원회코드', label: '위원회\n코드', width: 'w-[80px]', className: `text-center` },
        { key: '사업참가자구분', label: '사업참가자\n구분', width: 'w-[90px]', className: `text-center` },
        { key: '상태', label: '상태', width: 'w-[100px]', className: `text-center` },
        { key: '성명', label: '성명', width: 'w-[100px]', className: `text-center` },
        { key: '소속기관', label: '소속기관', width: 'w-[100px]', className: `text-center` },
        { key: '부서명', label: '부서명', width: 'w-[100px]', className: `text-center` },
        { key: '직위', label: '직위', width: 'w-[100px]', className: `text-center` },
        { key: '전화번호', label: '전화번호', width: 'w-[138px]', className: `text-center` },
        { key: '휴대폰번호', label: '휴대폰번호', width: 'w-[138px]', className: `text-center` },
        { key: 'Email', label: 'Email', width: 'w-[138px]', className: `text-center` },
        { key: '주소', label: '주소', width: 'w-[138px]', className: `text-center` },
        { key: '우편번호', label: '우편번호', width: 'w-[100px]', className: `text-center` },
        { key: '추천일', label: '추천일', width: 'w-[118px]', className: `text-center` },
    ];
    const TITLE = `활동중인 전체 위원 명단(위원회명 포함)`;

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
