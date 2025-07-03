import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import CheckBox from '@/components/new_cms/common/CheckBox';
import NewCmsIconFileUpload from '@/components/icon/new_cms/icon-file-upload';
import FileUploadModalContent from './FileUploadModalContent';
import ExtractedTermsListModalContent from './ExtractedTermsListModalContent';

const mockData = [
    {
        id: 1,
        date: '2023-09-15',
        fileName: '[KISTEP+브리프]+’데이터+보안’_시대의_10대_미래유망기술-복사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 2,
        date: '2023-09-21',
        fileName: '이슈보고서 2(메타버스 이슈보고서).pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 3,
        date: '2023-09-14',
        fileName: '최신 ICT 시사상식 2021 관심분야 조사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 4,
        date: '2023-09-15',
        fileName: '[KISTEP+브리프]+’데이터+보안’_시대의_10대_미래유망기술-복사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 5,
        date: '2023-09-21',
        fileName: '이슈보고서 2(메타버스 이슈보고서).pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 6,
        date: '2023-09-14',
        fileName: '최신 ICT 시사상식 2021 관심분야 조사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 7,
        date: '2023-09-15',
        fileName: '[KISTEP+브리프]+’데이터+보안’_시대의_10대_미래유망기술-복사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 8,
        date: '2023-09-21',
        fileName: '이슈보고서 2(메타버스 이슈보고서).pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 9,
        date: '2023-09-14',
        fileName: '최신 ICT 시사상식 2021 관심분야 조사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
    {
        id: 10,
        date: '2023-09-14',
        fileName: '최신 ICT 시사상식 2021 관심분야 조사.pdf',
        fileSize: '841.5K',
        manager: '관리자',
        state: '추출완료',
    },
];

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
}

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows }: Props) => {
    const columns = [
        { key: 'checkbox', label: '', width: 'w-[50px]' },
        { key: 'date', label: '업로드 일자', width: 'w-[300px]' },
        { key: 'fileName', label: '파일명', width: 'w-full', className: 'text-[#0B50D0] cursor-pointer underline' },
        { key: 'fileSize', label: '파일크기', width: 'w-[200px]' },
        { key: 'manager', label: '담당자', width: 'w-[200px]' },
        { key: 'state', label: '상태', width: 'w-[200px]' },
    ];

    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isFileUploadModalOpen, setIsFileUploadModalOpen] = useState(false);
    const [isExtractedTermsListModalOpen, setIsExtractedTermsListModalOpen] = useState(false);
    const [selectedCellData, setSelectedCellData] = useState<any>(null);
    const allRowIds = mockData.map((data) => data.id);

    const handleSelectAll = () => {
        const allRowIdsString = allRowIds.map((id) => id.toString());

        if (isAllSelected) {
            setSelectedRows([]);
            setIsAllSelected(false);
            return;
        }

        setSelectedRows(allRowIdsString);
        setIsAllSelected(true);
        return;
    };

    const onCellClick = (id?: string | number, key?: string) => {
        if (key === 'fileName') {
            setIsExtractedTermsListModalOpen(true);
            setSelectedCellData(mockData.find((data) => data.id === id));
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconFileUpload />} width="w-[140px]" fontWeight="bold" onClick={() => setIsFileUploadModalOpen(true)}>
                        파일 업로드
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => {
                            if (column.key === 'checkbox') {
                                return (
                                    <TableHeaderCell key={column.key} width={column.width}>
                                        <CheckBox isSelected={isAllSelected} id={0} content="" onChange={handleSelectAll} className="w-full" />
                                    </TableHeaderCell>
                                );
                            }
                            return (
                                <TableHeaderCell key={column.key} width={column.width}>
                                    {column.label}
                                </TableHeaderCell>
                            );
                        })}
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isUnClickable
                            isSelected={selectedRows.includes(data.id.toString())}
                            onSelect={(id: string | number) => handleRowSelect(id.toString())}
                            onClick={onCellClick}
                        />
                    ))}
                </tbody>
            </table>
            <FileUploadModalContent isOpen={isFileUploadModalOpen} onClose={() => setIsFileUploadModalOpen(false)} />
            <ExtractedTermsListModalContent isOpen={isExtractedTermsListModalOpen} onClose={() => setIsExtractedTermsListModalOpen(false)} selectedData={selectedCellData} />
        </section>
    );
};

export default TableSection;
