'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import Button from '@/components/ui/new-cms/Button';
import FilePicker from '@/components/new_cms/common/FilePicker';
import BottomSection from './BottomSection';

type RowType = {
    file: string;
    version: string;
    delete: string;
};

const columns = [
    { key: 'file', label: '파일명', width: 'w-[500px]' },
    { key: 'version', label: '버전', width: 'flex-[1_0_0]' },
    { key: 'delete', label: '삭제', width: 'w-[86px]' },
];

const mockData = {
    file: '',
    version: 'YYYY-MM-DD',
    delete: '',
};

//TODO: 첨부파일 등록, 삭제 기능 (어떤 방식으로 추가하고 삭제하는 것인지 기획명시 x -> 추후 확인 필요 )
const DomesticStandardExcelUpload = () => {
    const [rows, setRows] = useState<RowType[]>([mockData]);

    const variantHandler = (key: string, index: number, row: RowType) => {
        switch (key) {
            case 'file':
                return <FilePicker name="file" />;
            case 'delete':
                return (
                    <Button width="w-14" variant="red" fontWeight="bold">
                        삭제
                    </Button>
                );
            default:
                return row[key];
        }
    };

    const SubTableRowCell = ({ row, rowIndex }: { row: RowType; rowIndex: number }) => {
        return (
            <tr>
                {columns.map(({ key, width }) => (
                    <td key={key} width={width} className="border-r border-[#E6E8EA] text-center">
                        {variantHandler(key, rowIndex, row)}
                    </td>
                ))}
            </tr>
        );
    };

    return (
        <>
            <Title>국가표준관리</Title>
            <section className="flex w-full flex-col">
                <SubTitle>국가표준 엑셀 업로드</SubTitle>
                <div className="flex w-full items-center justify-between gap-[10px]">
                    <li className="text-[15px] text-[#58616A]">첨부파일은 최대 5개, 100MB이하만 등록 가능합니다.</li>
                    <div className="flex items-center gap-[10px]">
                        <Button width="w-[113px]" fontWeight="bold" variant="navy">
                            첨부파일 등록
                        </Button>
                    </div>
                </div>
            </section>

            <section className="mt-[10px] flex flex-col gap-[15px] self-stretch">
                <table className="w-full table-fixed">
                    <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                        <tr>
                            {columns.map((column) => {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        {column.label}
                                    </TableHeaderCell>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, index) => {
                            return <SubTableRowCell key={index} row={row} rowIndex={index} />;
                        })}
                    </tbody>
                </table>
            </section>
            <BottomSection />
        </>
    );
};

export default DomesticStandardExcelUpload;
