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
        { key: '과제채택', label: '과제채택', width: 'w-full', className: `text-center` },
        { key: '과제시작', label: '과제채택', width: 'w-full', className: `text-center` },
        { key: '초안작성중', label: '초안작성중', width: 'w-full', className: `text-center` },
        { key: '초안작성완료', label: '초안작성완료', width: 'w-full', className: `text-center` },
        { key: '의견수렴완료', label: '의견수렴완료', width: 'w-full', className: `text-center` },
        { key: '의견검토완료', label: '의견검토완료', width: 'w-full', className: `text-center` },
        { key: '표준안심의', label: '표준안\n심의', width: 'w-full', className: `text-center` },
        { key: '운영위원회조정', label: '운영위원회\n조정', width: 'w-full', className: `text-center` },
        { key: '단체표준안심의', label: '단체표준안\n심의', width: 'w-full', className: `text-center` },
        { key: '표준공고', label: '표준공고', width: 'w-full', className: `text-center` },
        { key: '과제폐지', label: '과제폐지', width: 'w-full', className: `text-center` },
        { key: '초안통합', label: '초안통합', width: 'w-full', className: `text-center` },
        { key: '국가표준채택건의', label: '국가표준\n채택건의', width: 'w-full', className: `text-center` },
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
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="!px-[6px] !py-0" />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
