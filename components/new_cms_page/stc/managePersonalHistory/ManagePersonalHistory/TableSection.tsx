'use client';
import TitleTopHeadTableCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopHeadTableCell';
import TitleTopTableRowCell from '@/components/new_cms/stc/table/titleTopTable/TitleTopTableRowCell';
import Button from '@/components/ui/new-cms/Button';
interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
}

const TableSection = ({ mockData, totalCount }: Props) => {
    const columns = [
        { key: 'id', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: '회사명', label: '회사명', width: 'w-[160px]', className: `text-center whitespace-pre-wrap` },
        { key: '회원사 구분', label: '회원사 구분', width: 'w-[120px]', className: `text-center whitespace-pre-wrap` },
        { key: 'linkText', label: '성명', width: 'w-[160px]', className: `text-center` },
        { key: 'E-mail', label: 'E-mail', width: 'w-[200px]', className: `text-center` },
        { key: '직책', label: '직책', width: 'w-full', className: `text-center` },
        { key: '위원회명', label: '위원회명', width: 'w-[380px]', className: `text-left justify-start` },
        { key: '위원회직책', label: '위원회직책', width: 'w-full', className: `text-center` },
        { key: '활동상태', label: '활동상태', width: 'w-full', className: `text-center` },
    ];

    const handleSaveExcel = () => {
        //TODO: 엑셀 저장 기능 추가
    };
    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={handleSaveExcel}>
                    엑셀 저장
                </Button>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            return (
                                <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                    {column.label}
                                </TitleTopHeadTableCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return <TitleTopTableRowCell key={data.id + idx} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
