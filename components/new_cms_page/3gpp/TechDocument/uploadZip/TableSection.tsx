import { useState } from 'react';
import NewCmsIconZip from '@/components/icon/new_cms/icon-zip';
import NewCmsIconXml from '@/components/icon/new_cms/icon-xml';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import UploadResultModalContent from './UploadResultModalContent';

const baseData = {
    id: '00',
    title: '파일명',
    createdAt: 'YYYY-MM-DD HH:MM:SS',
    state: 'DONE',
    totalCount: 131,
    successCount: 10,
    failCount: 130,
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    ...baseData,
    id: '0' + i,
}));

const columns = [
    { key: 'id', label: 'No.', width: 'w-[60px]' },
    { key: 'title', label: '파일명', width: 'w-full' },
    { key: 'createdAt', label: '생성일시', width: 'w-[240px]' },
    { key: 'state', label: '상태', width: 'w-[160px]' },
    { key: 'totalCount', label: '전체', width: 'w-[140px]' },
    { key: 'successCount', label: '성공', width: 'w-[140px]' },
    { key: 'failCount', label: '실패', width: 'w-[140px]' },
    { key: 'resultView', label: '', width: 'w-[120px]' },
    { key: 'delete', label: '', width: 'w-[120px]' },
];

interface Props {
    totalCount: number;
}

const TableSection = ({ totalCount }: Props) => {
    const defaultGroup = columns.slice(0, 4);
    const [isResultModalOpen, setIsResultModalOpen] = useState(false);

    const handleResultModal = () => {
        setIsResultModalOpen(true);
    };
    //TODO: 삭제 api 로직 추가
    const handleDelete = (id: string) => {
        const confirmed = window.confirm('삭제하시겠습니까?');

        if (!confirmed) return;

        return;
    };

    const onClickCell = (id: string, key: string) => {
        if (key === 'delete') {
            handleDelete(id);
        }
        if (key === 'resultView') {
            handleResultModal();
        }

        return;
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-[10px]">
                    <Button leftIcon={<NewCmsIconZip />} width="w-[140px]" fontWeight="bold">
                        압축파일 등록
                    </Button>
                    <Button leftIcon={<NewCmsIconXml />} width="w-[140px]" fontWeight="bold">
                        XML 파일 등록
                    </Button>
                </div>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] bg-red-500 shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {defaultGroup.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width} rowSpan={2}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                        <TableHeaderCell width="w-[420px]" colSpan={3}>
                            처리결과
                        </TableHeaderCell>
                        <TableHeaderCell width="w-[120px]" rowSpan={2} />
                        <TableHeaderCell width="w-[120px]" rowSpan={2} />
                    </tr>
                    <tr>
                        <TableHeaderCell width="w-[140px]">전체</TableHeaderCell>
                        <TableHeaderCell width="w-[140px]">성공</TableHeaderCell>
                        <TableHeaderCell width="w-[140px]">실패</TableHeaderCell>
                        <th />
                    </tr>
                </thead>
                <tbody>
                    {mockData.map((data) => (
                        <TableRowCell
                            key={data.id}
                            data={data}
                            columns={columns}
                            isUnClickable
                            onClick={(id, key) => {
                                if (id && typeof id === 'string' && key) {
                                    onClickCell(id, key);
                                }
                            }}
                        />
                    ))}
                </tbody>
            </table>
            {isResultModalOpen && <UploadResultModalContent isOpen={isResultModalOpen} onClose={() => setIsResultModalOpen(false)} />}
        </section>
    );
};

export default TableSection;
