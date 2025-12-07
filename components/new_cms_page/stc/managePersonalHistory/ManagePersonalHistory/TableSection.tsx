'use client';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';

import Button from '@/components/ui/new-cms/Button';
interface Props {
    mockData: { [key: string]: any }[];
    totalCount: number;
    onDownloadExcel: () => void
}

const TableSection = ({ mockData, totalCount, onDownloadExcel }: Props) => {
    const columns = [
        { key: 'rn', label: 'No.', width: 'w-[100px]', className: `text-center` },
        { key: 'companyName', label: '회사명', width: 'w-[160px]', className: `text-center whitespace-pre-wrap` },
        { key: '회원사 구분', label: '회원사 구분', width: 'w-[120px]', className: `text-center whitespace-pre-wrap` },
        { key: 'linkText', label: '성명', width: 'w-[160px]', className: `text-center` },
        { key: 'email', label: 'E-mail', width: 'w-[200px]', className: `text-center` },
        { key: 'position', label: '직책', width: 'w-full', className: `text-center` },
        { key: 'committeName', label: '위원회명', width: 'w-[380px]', className: `text-left justify-start` },
        { key: '위원회직책', label: '위원회직책', width: 'w-full', className: `text-center` },
        { key: 'changeSection', label: '활동상태', width: 'w-full', className: `text-center` },
    ];


    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/cms/assets/icon/stc/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={onDownloadExcel}>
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
                        return <TitleTopTableRowCell key={data.id ?? `row-${idx}`} data={data} columns={columns} />;
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
