'use client';
import { TitleTopHeadTableCell, TitleTopTableRowCell } from '@/components/new_cms/stc/table/index';
import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

interface Props {
    mockData: { [key: string]: any }[];
    ids: string[];
    selectedRows: string[];
    onClickRowSelectButton: (id: string) => void;
    onClickSelectAllButton: (id: string[]) => void;
    onClickUnSelectAllButton: () => void;
    onDownloadExcel: () => void
    onDownloadExcelIncludeTask: () => void
    totalCount: number;
}

const TableSection = ({ mockData, ids, selectedRows, onClickRowSelectButton, onClickSelectAllButton, onClickUnSelectAllButton, onDownloadExcel, onDownloadExcelIncludeTask, totalCount }: Props) => {
    const columns = [
        { key: 'rn', label: 'No.', width: 'w-[120px]', className: `text-center` },
        { key: 'standardNo', label: '표준번호', width: 'w-[200px]', className: `text-center whitespace-pre-wrap` },
        { key: 'korStandard', label: '표준명', width: 'w-[520px]', className: `text-center` },
        { key: 'publishDate', label: '제개정일', width: 'w-[200px]', className: `text-center` },
        { key: 'cCommitCodeSub', label: '담당PG', width: 'w-[200px]', className: `text-center` },
        { key: 'managementNo', label: '관리번호', width: 'w-[180px]', className: `text-center` },
        { key: 'managementSeq', label: 'SFQ', width: 'w-full', className: `text-center` },
    ];

    const onClickSaveExcelButton = () => {
        //TODO:  검색결과 엑셀 다운로드
        onDownloadExcel();
    };
    const onClickSaveExcelIncludeTaskButton = () => {
        //TODO: 검색결과(과제포함) 엑셀 다운로드
        onDownloadExcelIncludeTask();
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex items-center gap-[10px]">
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            onClickSaveExcelButton();
                        }}
                    >
                        <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                        엑셀 저장
                    </Button>
                    <Button
                        width="w-[182px]"
                        fontWeight="bold"
                        variant="default"
                        onClick={() => {
                            onClickSaveExcelIncludeTaskButton();
                        }}
                    >
                        <Image src="/cms/assets/icon/stc/EXCEL.svg" alt="EXCEL" width={20} height={20} unoptimized />
                        엑셀 저장(과제포함)
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] ">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TitleTopHeadTableCell
                                        key={column.key}
                                        checkBox={{ ids: ids, selectedRows: selectedRows, onClickSelectAllButton: onClickSelectAllButton, onClickUnSelectAllButton: onClickUnSelectAllButton }}
                                        keyName={column.key}
                                        width={column.width}
                                    ></TitleTopHeadTableCell>
                                );
                            } else {
                                return (
                                    <TitleTopHeadTableCell key={column.key} keyName={column.key} width={column.width}>
                                        {column.label}
                                    </TitleTopHeadTableCell>
                                );
                            }
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data, idx) => {
                        return (
                            <TitleTopTableRowCell
                                key={data.id + idx}
                                data={data}
                                isSelected={selectedRows.includes(String(data.id))}
                                onSelect={(id: string | number) => onClickRowSelectButton(id.toString())}
                                columns={columns}
                                redirectUrl={`/apps/STC/standardizationDrive/standardsInformationCommunicationOrganizations/detail?standardNo=${data.standardNo}&managementNo=${data.managementNo}&managementSeq=${data.managementSeq}`}
                            />

                        );
                    })}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
