import { useState } from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { useToast } from '@/hooks/use-toast';
import { GDItem, useDownloadGDExcel, DownloadGDExcelParams } from './api';
import { useIsoCmsCommonApi } from '../common/api';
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

const TableSection = ({ gdList, totalCount, selectedRows, handleRowSelect, setSelectedRows, loading, searchState }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const allRowIds = gdList.map((data) => data.gdId);

    const { toast } = useToast();
    const { downloadExcel } = useDownloadGDExcel();
    const { insertDownloadReason } = useIsoCmsCommonApi();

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

    const onDownload = async (reason: string) => {
        if (!reason || reason.trim() === '') {
            toast({
                title: '다운로드 사유 입력',
                description: '다운로드 사유를 입력해주세요.',
                variant: 'destructive',
            });
            return;
        }

        setIsDownloading(true);

        try {
            // 1. 다운로드 사유 입력 API 호출
            console.log('📝 [Step 1/3] 다운로드 사유 입력 중...', {
                menu: 'GD 관리',
                title: 'GD 목록 엑셀 다운로드',
                downReason: reason,
                workCode: 'E',
            });

            const reasonResult = await insertDownloadReason({
                menu: 'GD 관리',
                title: 'GD 목록 엑셀 다운로드',
                downReason: reason,
                workCode: 'E',
            });

            console.log('✅ [Step 1/3] 다운로드 사유 입력 완료:', reasonResult);

            // 2. 엑셀 다운로드 API 호출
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

            console.log('📥 [Step 2/3] 엑셀 다운로드 시작...', downloadParams);

            const { blob, fileName } = await downloadExcel(downloadParams);
            console.log('✅ [Step 2/3] 엑셀 다운로드 완료:', { fileName, blobSize: blob.size });

            // 3. 파일 다운로드
            console.log('💾 [Step 3/3] 파일 저장 시작...');
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName || 'GD_목록.xlsx';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            console.log('✅ [Step 3/3] 파일 저장 완료');

            toast({
                title: '다운로드 완료',
                description: '엑셀 파일이 다운로드되었습니다.',
            });

            setIsDownloadModalOpen(false);
        } catch (error: any) {
            console.error('❌ [다운로드 실패]:', error);

            // 에러 메시지 상세 분석
            let errorMessage = '엑셀 다운로드 중 오류가 발생했습니다.';
            let statusCode = error?.response?.status;

            console.log('📊 [에러 분석]:', {
                hasResponse: !!error?.response,
                statusCode: statusCode,
                dataType: error?.response?.data?.constructor?.name,
                errorMessage: error?.message,
            });

            // Blob 타입의 에러 데이터 처리
            if (error?.response?.data instanceof Blob) {
                // Blob 크기가 0이면 빈 응답
                if (error.response.data.size === 0) {
                    console.warn('⚠️ 서버에서 빈 응답 반환');
                    if (statusCode === 500) {
                        errorMessage =
                            '서버 내부 오류가 발생했습니다.\n\n가능한 원인:\n1. 서버의 Excel 생성 라이브러리 설정 문제\n2. 데이터베이스 연결 오류\n3. 시스템 리소스 부족\n\n시스템 관리자에게 문의해주세요.';
                    } else if (statusCode === 400) {
                        errorMessage = '잘못된 요청입니다. 검색 조건을 확인해주세요.';
                    } else {
                        errorMessage = `서버 오류 (상태 코드: ${statusCode}).\n시스템 관리자에게 문의해주세요.`;
                    }
                } else {
                    try {
                        const text = await error.response.data.text();
                        console.log('📄 [서버 에러 응답]:', text);

                        // 응답이 비어있지 않은 경우에만 JSON 파싱 시도
                        if (text && text.trim()) {
                            try {
                                const jsonData = JSON.parse(text);
                                if (jsonData.message) {
                                    const serverMessage = jsonData.message;

                                    // 서버 폰트/AWT 관련 오류 감지
                                    if (
                                        serverMessage.includes('libfreetype') ||
                                        serverMessage.includes('fontmanager') ||
                                        serverMessage.includes('X11FontManager') ||
                                        serverMessage.includes('sun.awt')
                                    ) {
                                        errorMessage =
                                            '서버 환경 설정 오류입니다.\n엑셀 다운로드를 위한 시스템 라이브러리(libfreetype, fontconfig 등)가 설치되지 않았습니다.\n시스템 관리자에게 문의해주세요.';
                                    } else {
                                        errorMessage = serverMessage;
                                    }
                                }
                            } catch (parseError) {
                                console.warn('⚠️ JSON 파싱 실패, 원본 텍스트 사용');
                                // JSON이 아닌 경우 텍스트 그대로 사용
                                if (text.length < 500) {
                                    errorMessage = `서버 오류: ${text}`;
                                } else {
                                    errorMessage = '서버 오류가 발생했습니다. 시스템 관리자에게 문의해주세요.';
                                }
                            }
                        } else {
                            // 응답이 비어있는 경우
                            if (statusCode === 500) {
                                errorMessage = '서버 내부 오류가 발생했습니다.\n시스템 관리자에게 문의해주세요.';
                            } else if (statusCode === 400) {
                                errorMessage = '잘못된 요청입니다. 검색 조건을 확인해주세요.';
                            }
                        }
                    } catch (e) {
                        console.error('❌ [에러 메시지 파싱 실패]:', e);
                        // 파싱 실패 시 상태 코드에 따른 기본 메시지
                        if (statusCode === 500) {
                            errorMessage = '서버 내부 오류가 발생했습니다.\n시스템 관리자에게 문의해주세요.';
                        } else if (statusCode === 400) {
                            errorMessage = '잘못된 요청입니다. 검색 조건을 확인해주세요.';
                        }
                    }
                }
            } else if (error?.response?.data?.message) {
                const serverMessage = error.response.data.message;

                // 서버 폰트/AWT 관련 오류 감지
                if (serverMessage.includes('libfreetype') || serverMessage.includes('fontmanager') || serverMessage.includes('X11FontManager') || serverMessage.includes('sun.awt')) {
                    errorMessage = '서버 환경 설정 오류입니다.\n엑셀 다운로드를 위한 시스템 라이브러리가 설치되지 않았습니다.\n시스템 관리자에게 문의해주세요.';
                } else {
                    errorMessage = serverMessage;
                }
            } else if (error?.message) {
                // 일반 에러 메시지 처리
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
                duration: 5000, // 중요한 오류이므로 5초간 표시
            });

            // 오류 발생 시에도 팝업 닫기
            setIsDownloadModalOpen(false);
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
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" onClick={() => setIsDownloadModalOpen(true)} disabled={isDownloading}>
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
                            // TableRowCell에 필요한 id 속성 추가
                            const rowData = {
                                ...data,
                                id: data.gdId,
                            };

                            // 고유한 key 생성: no 필드 사용 (없으면 index와 gdId 조합)
                            const uniqueKey = data.no ? `gd-${data.no}` : `gd-${index}-${data.gdId}`;

                            return (
                                <TableRowCell
                                    key={uniqueKey}
                                    data={rowData}
                                    columns={columns}
                                    isSelected={selectedRows.includes(data.gdId.toString())}
                                    onSelect={(id: string | number) => handleRowSelect(id.toString())}
                                    isUnClickable
                                />
                            );
                        })
                    )}
                </tbody>
            </table>
            <ReasonInputModal type="download" isOpen={isDownloadModalOpen} onClose={() => setIsDownloadModalOpen(false)} onSave={onDownload} />
        </section>
    );
};

export default TableSection;
