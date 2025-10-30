'use client';

import { useState } from 'react';
import Title from '@/components/ui/new-cms/Title';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import Button from '@/components/ui/new-cms/Button';
import BottomSection from './BottomSection';
import { useUploadExcelFile } from '../hooks/useNationalStandard';

type RowType = {
    file: File | null;
    fileName: string;
    version: string;
};

const columns = [
    { key: 'file', label: '파일명', width: 'w-[500px]' },
    { key: 'version', label: '버전', width: 'flex-[1_0_0]' },
    { key: 'delete', label: '삭제', width: 'w-[86px]' },
];

const DomesticStandardExcelUpload = () => {
    const [rows, setRows] = useState<RowType[]>([]);
    const uploadMutation = useUploadExcelFile();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        const file = e.target.files?.[0];
        if (file) {
            setRows((prev) =>
                prev.map((row, i) =>
                    i === index
                        ? {
                              ...row,
                              file,
                              fileName: file.name,
                              version: new Date().toISOString().split('T')[0],
                          }
                        : row
                )
            );
        }
    };

    const handleAddFile = () => {
        if (rows.length >= 5) {
            alert('첨부파일은 최대 5개까지만 등록 가능합니다.');
            return;
        }
        setRows((prev) => [...prev, { file: null, fileName: '', version: '' }]);
    };

    const handleDeleteFile = (index: number) => {
        setRows((prev) => prev.filter((_, i) => i !== index));
    };

    const variantHandler = (key: string, index: number, row: RowType) => {
        switch (key) {
            case 'file':
                return (
                    <div className="flex items-center gap-2 px-2">
                        <input
                            type="file"
                            accept=".xlsx, .xls"
                            onChange={(e) => handleFileChange(e, index)}
                            className="w-full"
                        />
                        {row.fileName && <span className="text-sm text-gray-600">{row.fileName}</span>}
                    </div>
                );
            case 'delete':
                return (
                    <Button width="w-14" variant="red" fontWeight="bold" onClick={() => handleDeleteFile(index)}>
                        삭제
                    </Button>
                );
            default:
                return row[key as keyof RowType];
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
                        <Button 
                            width="w-[113px]" 
                            fontWeight="bold" 
                            variant="navy"
                            onClick={handleAddFile}
                            disabled={rows.length >= 5}
                        >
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
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                    첨부파일 등록 버튼을 클릭하여 파일을 추가해주세요.
                                </td>
                            </tr>
                        ) : (
                            rows.map((row, index) => {
                                return <SubTableRowCell key={index} row={row} rowIndex={index} />;
                            })
                        )}
                    </tbody>
                </table>
            </section>
            <BottomSection rows={rows} uploadMutation={uploadMutation} />
        </>
    );
};

export default DomesticStandardExcelUpload;
