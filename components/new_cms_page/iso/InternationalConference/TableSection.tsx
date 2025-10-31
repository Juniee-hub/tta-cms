import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import LoadingDialog from '@/components/common/form/Loading';
import NewCmsIconExcel from '@/components/icon/new_cms/icon-excel';
import Button from '@/components/ui/new-cms/Button';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISO } from '@/constants/routes';
import { SearchType } from '.';
import { useIsoCmsCommonApi } from '../common/api';
import { internationalConferenceApi, InternationalMeetingItem } from './api/internationalConference';
import { useState } from 'react';

interface Props {
    listData: InternationalMeetingItem[];
    totalCount: number;
    isLoading: boolean;
    searchParams: SearchType;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[60px]' },
    { key: 'cmtType', label: '위원회 구분', width: 'flex-[1_0_0]' },
    { key: 'cmtName', label: '전문위원회', width: 'flex-[1_0_0]' },
    { key: 'confName', label: '회의명', width: 'flex-[1_0_0]' },
    { key: 'date', label: '회의기간', width: 'flex-[1_0_0]' },
    { key: 'confType', label: '회의형태', width: 'flex-[1_0_0]' },
    { key: 'confAreaRef', label: '회의지역', width: 'flex-[1_0_0]' },
    { key: 'cityName', label: '도시', width: 'flex-[1_0_0]' },
    { key: 'wgName', label: 'WG 그룹', width: 'flex-[1_0_0]' },
    { key: 'ptcpCount', label: '총 참여인원', width: 'w-[100px]' },
    { key: 'useAt', label: '사용여부', width: 'w-[100px]' },
    { key: 'regDate', label: '등록일', width: 'flex-[1_0_0]' },
];

const TableSection = ({ listData, totalCount, isLoading, searchParams }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);

    const { insertDownloadReason } = useIsoCmsCommonApi();

    // 다운로드 처리
    const handleDownloadWithReason = async (reason: string) => {
        if (!reason.trim()) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            // 1. 다운로드 사유 입력
            await insertDownloadReason({
                menu: '전체 국제회의',
                title: '국제회의 목록',
                downReason: reason,
                workCode: 'E',
            });

            console.log('✅ 다운로드 사유 입력 완료');

            // 2. 엑셀 다운로드
            const blob = await internationalConferenceApi.downloadExcel({
                searchValue1: searchParams.searchValue1,
                searchValue2: searchParams.searchValue2,
                searchValue3: searchParams.searchValue3,
                searchKeyword: searchParams.searchKeyword,
            });

            // 3. 파일 다운로드
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `국제회의_목록_${new Date().toISOString().slice(0, 10)}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            console.log('✅ 엑셀 다운로드 완료');
            alert('엑셀 다운로드가 완료되었습니다.');
            setIsDownloadModalOpen(false);
            setIsDownloading(false);
        } catch (error) {
            console.error('❌ 다운로드 실패:', error);
            alert('다운로드에 실패했습니다.');
            setIsDownloading(false);
        }
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 표시용 데이터 변환
    const displayData = listData.map((item) => {
        // 날짜 형식 변환: "2024-06-17 09:00" -> "2024-06-17"
        const formatDate = (dateStr?: string) => {
            if (!dateStr) return '-';
            return dateStr.split(' ')[0]; // 공백 기준으로 앞부분만 가져오기
        };

        return {
            ...item,
            id: item.no?.toString() || '',
            no: item.no || '-',
            cmtType: item.cmtType || '-',
            cmtName: item.cmtName || '-',
            confName: item.confName || '-',
            date: item.confPeriodStart && item.confPeriodEnd 
                ? `${formatDate(item.confPeriodStart)} ~ ${formatDate(item.confPeriodEnd)}`
                : '-',
            confType: item.confType || '-',
            confAreaRef: item.confAreaRef || '-',
            cityName: item.cityName || '-',
            wgName: item.wgName || '-',
            ptcpCount: item.ptcpCount || 0,
            useAt: item.useAt || '-',
            regDate: formatDate(item.regDate),
        };
    });

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <Button 
                    width="w-[120px]" 
                    fontWeight="bold" 
                    leftIcon={<NewCmsIconExcel />} 
                    onClick={() => setIsDownloadModalOpen(true)} 
                    disabled={isDownloading || listData.length === 0}
                >
                    {isDownloading ? '처리중...' : '엑셀 저장'}
                </Button>
            </div>
            <table className="w-full table-fixed">
                <thead className="h-12 border-t border-[#052561] shadow-[0px_4px_14px_0px_rgba(0,0,0,0.05)]">
                    <tr>
                        {columns.map((column) => (
                            <TableHeaderCell key={column.key} width={column.width}>
                                {column.label}
                            </TableHeaderCell>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {displayData.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="h-40 text-center text-gray-500">
                                검색 결과가 없습니다.
                            </td>
                        </tr>
                    ) : (
                        displayData.map((data, index) => (
                            <TableRowCell 
                                key={data.no || index} 
                                data={data} 
                                columns={columns} 
                                redirectUrl={`${ISO.INTERNATIONAL_CONFERENCE}/${data.no}`} 
                            />
                        ))
                    )}
                </tbody>
            </table>

            <ReasonInputModal 
                type="download" 
                isOpen={isDownloadModalOpen} 
                onClose={() => setIsDownloadModalOpen(false)} 
                onSave={handleDownloadWithReason} 
            />
        </section>
    );
};

export default TableSection;
