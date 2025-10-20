import NewCmsIconDownload from '@/components/icon/new_cms/icon-download';
import CheckBox from '@/components/new_cms/common/CheckBox';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import axios from '@/lib/axios';
import { useQueryClient } from '@tanstack/react-query';
import { Empty, message } from 'antd';
import { useMemo, useState } from 'react';

const baseMockData = {
    title: '데이터복구 프로그램',
    content: '용례 내용',
    discoverDate: '2025-03-03',
    count: 13,
    state: '신규',
};

const mockData = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    ...baseMockData,
}));

const columns = [
    { key: 'checkbox', label: '', width: 'w-[50px]' },
    { key: 'title', label: '용어', width: 'w-[300px]' },
    { key: 'content', label: '용례', width: 'flex-[1_0_0]' },
    { key: 'discoverDate', label: '최초 발굴일', width: 'w-[180px]' },
    { key: 'count', label: '빈도', width: 'w-[120px]' },
    { key: 'state', label: '상태', width: 'w-[120px]' },
    { key: 'tdcDiscover', label: '', width: 'w-[200px]' },
];

interface Props {
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    listData: any;
}
type ExcelDownloadType = 'ALL' | 'SELECTED';

const TableSection = ({ totalCount, selectedRows, handleRowSelect, setSelectedRows, listData = mockData }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const allRowIds = listData.map((data) => data.discId);
    const [isDownloading, setIsDownloading] = useState(false);
    const MESSAGE_KEY = useMemo(() => 'excel-download', []); // 동일 키로 업데이트
    const queryClient = useQueryClient();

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

    const onConfirm = (msg: string) => {
        return window.confirm(msg);
    };

    const onCellClick = async (id?: string | number, key?: string) => {
        let confirmed = false;
        if (key === 'discover') {
            confirmed = onConfirm('용어를 제안 상태로 변경하시겠습니까?');
        }

        if (key === 'delete') {
            confirmed = onConfirm('용어를 삭제 상태로 변경하시겠습니까?');
        }
        if (!confirmed) return;

        let apiUrl = '';
        if (key === 'discover') {
            apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list/updateProposal`;
        }
        if (key === 'delete') {
            apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list/updateDelete`;
        }
        try {
            await axios.post(apiUrl, {
                discIds: id,
            });
            await queryClient.invalidateQueries({ queryKey: ['termFindList'] });
            message.info('성공적으로 처리되었습니다.');
        } catch (error) {
            message.error('처리 중 오류가 발생했습니다.');
        }
    };

    const excelDownload = async (type: ExcelDownloadType) => {
        if (isDownloading) {
            message.warning('이미 다운로드 중입니다. 잠시만 기다려주세요.');
            return;
        }

        const apiUrl = `${process.env.NEXT_PUBLIC_TDC_API_URL}/discovery/list/download`;

        // URL 결정 (ALL은 쿼리스트링 없음, SELECTED만 discIds 붙임)
        let finalUrl = apiUrl;
        if (type === 'SELECTED') {
            const ids = [...selectedRows];
            if (!ids.length) {
                message.warning('다운로드할 항목이 없습니다.');
                return;
            }
            const params = new URLSearchParams();
            ids.forEach((id) => params.append('discIds', String(id))); // discIds=1&discIds=2 ...
            finalUrl = `${apiUrl}?${params.toString()}`;
        }

        try {
            setIsDownloading(true);
            message.loading({
                key: MESSAGE_KEY,
                content: '엑셀 다운로드를 시작합니다...',
                duration: 0, // 완료/실패로 교체될 때까지 유지
            });

            const res = await axios.get(finalUrl, {
                responseType: 'blob',
                headers: {
                    accept: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                },
            });

            // 파일명 파싱 (Content-Disposition 우선)
            const cd = res.headers['content-disposition'] as string | undefined;
            const filenameMatch = cd?.match(/filename\*?=(?:UTF-8''|")?([^";]+)/i)?.[1];
            const filename = filenameMatch ? decodeURIComponent(filenameMatch) : `discovery_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '')}.xlsx`;

            // 다운로드 트리거
            const blob = new Blob([res.data], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);

            await queryClient.invalidateQueries({ queryKey: ['termFindList'] });
            message.success({ key: MESSAGE_KEY, content: '엑셀 다운로드가 완료되었습니다.' });
        } catch (error: any) {
            // 서버가 blob으로 에러 보낼 수도 있으므로 로그 보조
            if (error?.response?.data instanceof Blob) {
                try {
                    const text = await error.response.data.text();
                    console.error('Download error payload:', text);
                } catch {}
            }
            message.error({ key: MESSAGE_KEY, content: '다운로드 중 오류가 발생했습니다.' });
        } finally {
            setIsDownloading(false);
        }
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconDownload />} width="w-[148px]" fontWeight="bold" onClick={() => excelDownload('ALL')}>
                        전체 다운로드
                    </Button>
                    <Button leftIcon={<NewCmsIconDownload isSelectDownload />} width="w-[148px]" fontWeight="bold" onClick={() => excelDownload('SELECTED')}>
                        선택 다운로드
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
                    {listData &&
                        listData.length > 0 &&
                        listData.map((data) => (
                            <TableRowCell
                                key={data.id}
                                data={data}
                                columns={columns}
                                isUnClickable
                                onClick={onCellClick}
                                isSelected={selectedRows.includes(data.id.toString())}
                                onSelect={(id: string | number) => handleRowSelect(data.id.toString())}
                            />
                        ))}
                    {listData.length < 1 && (
                        <tr>
                            <td colSpan={6}>
                                <Empty />
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
