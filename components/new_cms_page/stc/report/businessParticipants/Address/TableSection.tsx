import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[70px]', className: `text-center` },
        { key: '상태', label: '상태', width: 'w-[100px]', className: `text-center` },
        { key: '회사명', label: '회사명', width: 'w-[216px]', className: `text-center` },
        { key: '부서명', label: '부서명', width: 'w-[120px]', className: `text-center` },
        { key: '성명', label: '성명', width: 'w-[120px]', className: `text-center` },
        { key: '직책', label: '직책', width: 'w-[100px]', className: `text-center` },
        { key: '전화번호', label: '전화번호', width: 'w-[160px]', className: `text-center` },
        { key: '휴대폰번호', label: '휴대폰번호', width: 'w-[160px]', className: `text-center` },
        { key: 'Email', label: 'Email', width: 'w-[216px]', className: `text-center` },
        { key: '주소', label: '주소', width: 'w-[216px]', className: `text-center` },
        { key: '우편번호', label: '우편번호', width: 'w-[100px]', className: `text-center` },
    ];
    const TITLE = `사업참가자별 위원 명단`;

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
