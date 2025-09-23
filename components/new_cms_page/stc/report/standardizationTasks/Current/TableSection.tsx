import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';

interface Props {
    mockData: { [key: string]: any }[];
}

const TableSection = ({ mockData }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[60px]', className: `text-center` },
        { key: '담당기술위', label: '담당기술위', width: 'w-[180px]', className: `text-center` },
        { key: '과제 채택', label: '과제 채택', width: 'w-full', className: `text-center` },
        { key: '과제 시작', label: '과제 시작', width: 'w-full', className: `text-center` },
        { key: '초안작성중', label: '초안작성\n중', width: 'w-full', className: `text-center` },
        { key: '초안작성완료', label: '초안작성\n완료', width: 'w-full', className: `text-center` },
        { key: '의견수렴완료', label: '의견수렴\n완료', width: 'w-full', className: `text-center` },
        { key: '의견검토완료', label: '의견검토\n완료', width: 'w-full', className: `text-center` },
        { key: '표준안 심의', label: '표준안 심의', width: 'w-full', className: `text-center` },
        { key: '운영위원회조정', label: '운영위원회\n조정', width: 'w-full', className: `text-center` },
        { key: '단체표준안심의', label: '단체표준안\n심의', width: 'w-full', className: `text-center` },
        { key: '표준 공고', label: '표준 공고', width: 'w-full', className: `text-center` },
        { key: '과제 폐지', label: '과제 폐지', width: 'w-full', className: `text-center` },
        { key: '초안 통합', label: '초안 통합', width: 'w-full', className: `text-center` },
        { key: '진행과제수', label: '진행과제수', width: 'w-full', className: `text-center` },
    ];
    const TITLE = `표준화과제 추진현황`;

    return (
        <section className="mt-6 flex flex-col self-stretch">
            <SectionTitle button={<p className="text-right text-[15px]  font-medium text-[#6d7882]">기간 : YYYY-MM-DD ~ YYYY-MM-DD</p>}>{TITLE}</SectionTitle>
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
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} className="!px-[6px]" />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
