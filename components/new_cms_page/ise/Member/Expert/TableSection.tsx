import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCellDetail from '@/components/new_cms/common/table/TableRowCellDetail';
import Button from '@/components/ui/new-cms/Button';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import CheckBox from '@/components/new_cms/common/CheckBox';
import { TapType, SearchType } from '.';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { MEMBER } from '@/lib/data/ise/dropdown';
import ModalLayout from '@/components/new_cms/common/modal/ModalLayout';
import HistoryManagementModalContent from './historyManagementModalContent';
import { ISE } from '@/constants/routes';
import type { CMSExpertInfo } from '../api/member';
import { useUpdateCMSExpertList, useDownExcelCMSExpertList } from '../hooks/useMemberQueries';
import { message } from 'antd';

interface Props {
    experts: CMSExpertInfo[];
    isLoading: boolean;
    totalCount: number;
    selectedRows: string[];
    setSelectedRows: React.Dispatch<React.SetStateAction<string[]>>;
    handleRowSelect: (id: string) => void;
    currentTap: TapType;
    filters: SearchType;
    currentPage: number;
    pageSize: number;
}

const columns = [
    { key: 'checkbox', label: '', width: 'w-[60px]' },
    { key: 'id', label: 'No', width: 'w-[60px]' },
    { key: 'name', label: '이름', width: 'flex-[1_0_0]' },
    { key: 'position', label: '직급', width: 'flex-[1_0_0]' },
    { key: 'affiliation', label: '소속', width: 'flex-[1_0_0]' },
    { key: 'affiliationType', label: '소속기관 구분', width: 'flex-[1_0_0]' },
    { key: 'activityField', label: '세부활동분야', width: 'flex-[1_0_0]' },
    { key: 'email', label: '이메일', width: 'flex-[1_0_0]' },
    { key: 'state', label: '상태', width: 'flex-[1_0_0]' },
    { key: 'type', label: '구분', width: 'flex-[1_0_0]' },
    { key: 'createdAt', label: '등록일', width: 'flex-[1_0_0]' },
    { key: 'historyManagement', label: '이력관리', width: 'flex-[1_0_0]' },
];

const searchCodeMap: Record<string, string | undefined> = {
    '전체': undefined,
    '이름': '01',
    '소속': '02',
    '이메일': '03',
};

const searchKeywordMap: Record<string, string | undefined> = {
    '전체': undefined,
    '이름': 'NM',
    '소속': 'UNIT',
    '이메일': 'EML',
};

const getSortColumn = (sortType: string) => {
    const columnMap: Record<string, string> = {
        '이름': 'NM',
        '직급': 'PSTN',
        '소속': 'UNIT',
        '등록일': 'REG_DD',
    };

    return columnMap[sortType] || 'NM';
};

const TableSection = ({
    experts,
    isLoading,
    totalCount,
    selectedRows,
    handleRowSelect,
    setSelectedRows,
    currentTap,
    filters,
    currentPage,
    pageSize,
}: Props) => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const [isHistoryManagementModalOpen, setIsHistoryManagementModalOpen] = useState(false);
    const [selectedExpertId, setSelectedExpertId] = useState<number | null>(null);
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    const updateCMSExpertListMutation = useUpdateCMSExpertList();
    const excelDownloadMutation = useDownExcelCMSExpertList();

    const allRowIds = experts.map((expert) => expert.expSeq.toString());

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

    // 탭 필터링 (regNm 필드 사용)
    const filteredExperts = currentTap === '전체'
        ? experts
        : experts.filter((expert) => expert.regNm === currentTap);

    useEffect(() => {
        if (selectedRows.length === 0) {
            setIsAllSelected(false);
        } else if (selectedRows.length === filteredExperts.length) {
            setIsAllSelected(true);
        } else {
            setIsAllSelected(false);
        }
    }, [selectedRows, filteredExperts.length]);

    // 드롭다운 변경 핸들러 (구분 변경: 전문가, 명장, 준명장)
    const handleTypeChange = async (expSeq: number, newType: string, currentType: string) => {
        if (newType === currentType) {
            return;
        }

        const confirmed = window.confirm(`'${newType}'로 구분을 변경하시겠습니까?`);
        if (!confirmed) {
            return;
        }

        try {
            await updateCMSExpertListMutation.mutateAsync({
                updateCMSExpertList: [
                    {
                        expSeq,
                        regNm: newType,
                    },
                ],
            });
            messageApi.success('구분이 변경되었습니다.');
        } catch (error: any) {
            const errorMessage = error?.message || '구분 변경에 실패했습니다.';
            messageApi.error(errorMessage);
            console.error(error);
        }
    };

    // 엑셀 다운로드
    const handleExcelDownload = async () => {
        try {
            messageApi.loading({ content: '엑셀 다운로드 중...', key: 'excel', duration: 0 });

            // 엑셀 다운로드 파라미터 (검색 조건 포함)
            const trimmed = filters.searchValue?.trim() || '';
            const params: any = {
                sortColumn: getSortColumn(filters.sortType),
                sortOrder: filters.sortOption === '내림차순' ? 'DESC' : 'ASC',
            };

            if (trimmed) {
                params.searchValue = trimmed;

                const searchCode = searchCodeMap[filters.type];
                const searchKeyword = searchKeywordMap[filters.type];

                if (searchCode) {
                    params.searchCode = searchCode;
                }

                if (searchKeyword) {
                    params.searchKeyword = searchKeyword;
                }
            }

            if (filters.state !== '상태') {
                const statusMap: Record<string, string> = {
                    '신청': '01',
                    '승인': '02',
                    '미승인': '03',
                };
                params.stu = statusMap[filters.state];
            }

            if (filters.memberType !== '전체') {
                params.regNm = filters.memberType;
            }

            console.log('📥 엑셀 다운로드 요청 파라미터:', params);
            console.log('📥 전체 URL:', `${process.env.NEXT_PUBLIC_ISE_API_URL}/api/v1/ISE/cms/memberManage/DownExcelCMSExpertList`);

            await excelDownloadMutation.mutateAsync(params);
            messageApi.success({ content: '다운로드가 완료되었습니다.', key: 'excel', duration: 2 });
        } catch (error: any) {
            console.error('❌ 엑셀 다운로드 에러:', error);

            // 에러 상세 정보 확인
            if (error.response) {
                console.error('에러 응답 상태:', error.response.status);
                console.error('에러 응답 헤더:', error.response.headers);

                // Blob 에러 응답 읽기
                if (error.response.data instanceof Blob) {
                    try {
                        const text = await error.response.data.text();
                        console.error('에러 응답 내용:', text);

                        // JSON 파싱 시도
                        try {
                            const jsonError = JSON.parse(text);
                            console.error('에러 JSON:', jsonError);
                            messageApi.error({
                                content: jsonError.message || '서버 오류가 발생했습니다.',
                                key: 'excel',
                                duration: 3
                            });
                        } catch {
                            messageApi.error({
                                content: text || '서버 오류가 발생했습니다.',
                                key: 'excel',
                                duration: 3
                            });
                        }
                    } catch (blobError) {
                        console.error('Blob 읽기 실패:', blobError);
                        messageApi.error({
                            content: '서버 오류가 발생했습니다.',
                            key: 'excel',
                            duration: 3
                        });
                    }
                } else {
                    console.error('에러 응답 데이터:', error.response.data);
                    messageApi.error({
                        content: error.response.data?.message || `다운로드 실패: ${error.response.status}`,
                        key: 'excel',
                        duration: 3
                    });
                }
            } else {
                messageApi.error({
                    content: '다운로드 중 오류가 발생했습니다.',
                    key: 'excel',
                    duration: 2
                });
            }
        }
    };

    if (isLoading) {
        return (
            <section className="mt-6 flex flex-col gap-[15px] self-stretch">
                <div className="flex items-center justify-center py-10">
                    <p>로딩 중...</p>
                </div>
            </section>
        );
    }

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            {contextHolder}
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button leftIcon={<NewCmsIconExcel />} width="w-[133px]" fontWeight="bold" onClick={handleExcelDownload}>
                        엑셀 저장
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
                                        <CheckBox isSelected={isAllSelected} id={0} onChange={handleSelectAll} className="w-full" />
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
                    {filteredExperts.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="py-10 text-center">
                                데이터가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        filteredExperts.map((expert, index) => {
                            const expertId = expert.expSeq.toString();
                            const expertType = expert.regNm; // 전문가, 명장, 준명장
                            const hasType = expertType && expertType !== '-';

                            // 상태 매핑 (stu 필드: 01, 02, 03)
                            const getStatusText = (stu: string) => {
                                const statusMap: Record<string, string> = {
                                    '01': '미승인',
                                    '02': '승인',
                                    '03': '반려',
                                };
                                return statusMap[stu] || stu;
                            };

                            return (
                                <tr key={expert.expSeq} className="text-center">
                                    {columns.map((column) => {
                                        if (column.key === 'checkbox') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <CheckBox
                                                        isSelected={selectedRows.includes(expertId)}
                                                        id={expertId}
                                                        onChange={() => handleRowSelect(expertId)}
                                                        className="w-full"
                                                    />
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'id') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {(currentPage - 1) * pageSize + index + 1}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'name') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.nm || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'position') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.pstn || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'affiliation') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.unit || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'affiliationType') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.unitOrgCd || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'activityField') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.detActArea || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'email') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.eml || '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'state') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {getStatusText(expert.stu)}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'type' && hasType) {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <Dropdown
                                                        label={expertType}
                                                        items={MEMBER.MEMBER_TYPE.slice(1)}
                                                        currentValue={expertType}
                                                        onChangeValue={(value) => handleTypeChange(expert.expSeq, value, expertType)}
                                                        className="h-10 w-full !px-3"
                                                    />
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'type' && !hasType) {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    -
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'createdAt') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                    {expert.regDd ? new Date(expert.regDd).toLocaleDateString('ko-KR') : '-'}
                                                </TableRowCellDetail>
                                            );
                                        }
                                        if (column.key === 'historyManagement') {
                                            return (
                                                <TableRowCellDetail key={column.key} width={column.width}>
                                                    <div
                                                        className="cursor-pointer text-[#0B50D0] underline underline-offset-2"
                                                        onClick={() => {
                                                            setSelectedExpertId(expert.expSeq);
                                                            setIsHistoryManagementModalOpen(true);
                                                        }}
                                                    >
                                                        이력
                                                    </div>
                                                </TableRowCellDetail>
                                            );
                                        }
                                        return (
                                            <TableRowCellDetail key={column.key} width={column.width} onClick={() => router.push(`${ISE.MEMBER.EXPERT}/${expert.expSeq}`)}>
                                                -
                                            </TableRowCellDetail>
                                        );
                                    })}
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
            <ModalLayout
                title="이력관리"
                isOpen={isHistoryManagementModalOpen}
                onClose={() => {
                    setIsHistoryManagementModalOpen(false);
                    setSelectedExpertId(null);
                }}
                width="w-[750px]"
            >
                <HistoryManagementModalContent expertId={selectedExpertId} />
            </ModalLayout>
        </section>
    );
};

export default TableSection;
