import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { useToast } from '@/hooks/use-toast';
import { GDItem, useDownloadGDExcel, DownloadGDExcelParams } from './api';
import { SearchType } from './index';

interface Props {
    gdList: GDItem[];
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    loading: boolean;
    searchState: SearchType;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'no', label: 'No', width: 'w-[80px]' },
    { key: 'gdCmtName', label: '전문위원회', width: 'w-[180px]' },
    { key: 'gdWgName', label: 'WG', width: 'w-[200px]' },
    { key: 'memberType', label: '구분(회원)', width: 'w-[250px]' },
    { key: 'gdDepartmentKor', label: '소속', width: 'w-[300px]' },
    { key: 'gdName', label: '이름', width: 'w-[180px]' },
    { key: 'gdId', label: '아이디', width: 'w-[180px]' },
    { key: 'acquireDate', label: '취득일', width: 'w-[140px]' },
];

const MEMBER_TYPE_LABELS: Record<string, string> = {
    G: '대표 전문위원',
    U: '전문위원',
    A: '관리자',
    '': '',
};

const TableSection = ({ gdList, totalCount, selectedRows, handleRowSelect, setSelectedRows, loading, searchState }: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const allRowIds = gdList.map((data) => data.no.toString());

    const { toast } = useToast();
    const { downloadExcel } = useDownloadGDExcel();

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

    const onDownload = async () => {
        setIsDownloading(true);

        try {
            // 엑셀 다운로드 API 호출 (사유 입력 없이 바로 다운로드)
            const downloadParams: DownloadGDExcelParams = {
                searchKeyword: searchState.searchValue,
                searchValue1: searchState.searchValue1,
                searchValue2: searchState.searchValue2,
                searchValue3: searchState.searchValue3,
                searchValue4: searchState.searchValue4,
                searchValue5: searchState.searchValue5,
                searchValue6: searchState.searchValue6,
                searchValue7: searchState.searchValue7,
                searchValue8: searchState.searchValue8,
            };

            console.log('📥 [GD Excel Download] 다운로드 시작...', downloadParams);

            const { blob, fileName } = await downloadExcel(downloadParams);
            console.log('✅ [GD Excel Download] 다운로드 완료:', { fileName, blobSize: blob.size });

            // 파일 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName || 'GD_목록.xlsx';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            toast({
                title: '다운로드 완료',
                description: '엑셀 파일이 다운로드되었습니다.',
            });
        } catch (error: any) {
            console.error('❌ [GD Excel Download] 다운로드 실패:', error);

            // 에러 메시지 상세 분석
            let errorMessage = '엑셀 다운로드 중 오류가 발생했습니다.';
            let statusCode = error?.response?.status;

            // Blob 타입의 에러 데이터 처리
            if (error?.response?.data instanceof Blob) {
                if (error.response.data.size === 0) {
                    if (statusCode === 500) {
                        errorMessage = '서버 내부 오류가 발생했습니다.\n시스템 관리자에게 문의해주세요.';
                    } else if (statusCode === 400) {
                        errorMessage = '잘못된 요청입니다. 검색 조건을 확인해주세요.';
                    } else {
                        errorMessage = `서버 오류 (상태 코드: ${statusCode}).\n시스템 관리자에게 문의해주세요.`;
                    }
                } else {
                    try {
                        const text = await error.response.data.text();
                        if (text && text.trim()) {
                            try {
                                const jsonData = JSON.parse(text);
                                if (jsonData.message) {
                                    errorMessage = jsonData.message;
                                }
                            } catch (parseError) {
                                if (text.length < 500) {
                                    errorMessage = `서버 오류: ${text}`;
                                } else {
                                    errorMessage = '서버 오류가 발생했습니다. 시스템 관리자에게 문의해주세요.';
                                }
                            }
                        }
                    } catch (e) {
                        if (statusCode === 500) {
                            errorMessage = '서버 내부 오류가 발생했습니다.\n시스템 관리자에게 문의해주세요.';
                        } else if (statusCode === 400) {
                            errorMessage = '잘못된 요청입니다. 검색 조건을 확인해주세요.';
                        }
                    }
                }
            } else if (error?.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error?.message) {
                if (error.message.includes('서버에서 빈 파일')) {
                    errorMessage = '서버에서 빈 파일을 반환했습니다.\n조회된 데이터가 없거나 서버 오류가 발생했습니다.';
                } else if (error.message.includes('timeout')) {
                    errorMessage = '요청 시간이 초과되었습니다.\n데이터가 많거나 서버가 응답하지 않습니다.\n잠시 후 다시 시도해주세요.';
                } else {
                    errorMessage = error.message;
                }
            }

            toast({
                title: '다운로드 실패',
                description: errorMessage,
                variant: 'destructive',
                duration: 5000,
            });
        } finally {
            setIsDownloading(false);
        }
    };

    if (loading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex h-32 items-center justify-center">
                    <div className="text-gray-500">로딩 중...</div>
                </div>
            </section>
        );
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" onClick={onDownload} disabled={isDownloading}>
                        {isDownloading ? '다운로드 중...' : '엑셀 저장'}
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
                    {gdList.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-8 text-center text-gray-500">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        gdList.map((data, index) => {
                            const displayMemberType = MEMBER_TYPE_LABELS[data.memberType] ?? data.memberType;
                            const displayAcquireDate = data.regDate || data.acquireDate || '';

                            // TableRowCell에 필요한 id 속성 추가
                            const rowData = {
                                ...data,
                                id: data.gdId,
                                memberType: displayMemberType,
                                acquireDate: displayAcquireDate,
                            };

                            // 고유한 key 생성: no 필드 사용 (없으면 index와 gdId 조합)
                            const uniqueKey = data.no ? `gd-${data.no}` : `gd-${index}-${data.gdId}`;

                            return (
                                <TableRowCell
                                    key={uniqueKey}
                                    data={rowData}
                                    columns={columns}
                                    isSelected={selectedRows.includes(data.no.toString())}
                                    onSelect={(id: string | number) => handleRowSelect(data.no.toString())}
                                    isUnClickable
                                />
                            );
                        })
                    )}
                </tbody>
            </table>
        </section>
    );
};

export default TableSection;
