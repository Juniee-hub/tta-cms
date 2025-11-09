import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Button from '@/components/ui/new-cms/Button';
import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import LoadingDialog from '@/components/common/form/Loading';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISO } from '@/constants/routes';
import { DomesticMeetingItem } from './api/domesticConference';
import { SearchType } from '.';
import { useDownloadDomesticMeetingExcel } from './hooks/useDomesticConference';
import { useIsoCmsCommonApi } from '../common/api';
import { useState } from 'react';

interface Props {
    totalCount: number;
    listData: DomesticMeetingItem[];
    isLoading: boolean;
    searchParams: SearchType;
}

const columns = [
    { key: 'no', label: 'No', width: 'w-[60px]' },
    { key: 'cmtType', label: '위원회 구분', width: 'flex-[1_0_0]' },
    { key: 'cmtName', label: '전문위원회', width: 'flex-[1_0_0]' },
    { key: 'confName', label: '회의명', width: 'flex-[2_0_0]' },
    { key: 'confType', label: '회의형태', width: 'w-[80px]' },
    { key: 'confPeriod', label: '회의기간', width: 'flex-[1_0_0]' },
    { key: 'confPlace', label: '회의장소', width: 'flex-[1_0_0]' },
    { key: 'ptcpCount', label: '총 참여인원', width: 'w-[100px]' },
    { key: 'useAt', label: '사용여부', width: 'w-[80px]' },
    { key: 'regDate', label: '등록일', width: 'w-[100px]' },
];

const COMMITTEE_VALUE_TO_LABEL: Record<string, string> = {
    A: 'JTC1',
    B: 'ISO',
    C: 'IEC',
};
const USE_AT_VALUE_TO_LABEL: Record<string, string> = {
    Y: '사용',
    N: '미사용',
};

const TableSection = ({ totalCount, listData, isLoading, searchParams }: Props) => {
    const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
    const [isDownloading, setIsDownloading] = useState(false);
    const [downloadReason, setDownloadReason] = useState('');

    const { insertDownloadReason } = useIsoCmsCommonApi();
    const { mutate: downloadExcel } = useDownloadDomesticMeetingExcel();

    // 다운로드 처리
    const handleDownloadWithReason = async () => {
        const reason = downloadReason.trim();

        if (!reason) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            // 1. 다운로드 사유 입력
            await insertDownloadReason({
                menu: '전체 국내회의',
                title: '국내회의 목록',
                downReason: reason,
                workCode: 'E',
            });

            console.log('✅ 다운로드 사유 입력 완료');

            // 2. 엑셀 다운로드
            downloadExcel(
                {
                    searchValue1: searchParams.searchValue1,
                    searchValue2: searchParams.searchValue2,
                    searchValue3: searchParams.searchValue3,
                    searchKeyword: searchParams.searchValue,
                },
                {
                    onSuccess: () => {
                        console.log('✅ 엑셀 다운로드 완료');
                        setIsDownloadModalOpen(false);
                        setDownloadReason('');
                        setIsDownloading(false);
                    },
                    onError: (error) => {
                        console.error('❌ 엑셀 다운로드 실패:', error);
                        alert('엑셀 다운로드에 실패했습니다.');
                        setIsDownloading(false);
                    },
                }
            );
        } catch (error) {
            console.error('❌ 다운로드 사유 저장 실패:', error);
            alert('다운로드 사유 저장에 실패했습니다.');
            setIsDownloading(false);
        }
    };

    const handleOpenModal = () => {
        setDownloadReason('');
        setIsDownloadModalOpen(true);
    };

    const handleCloseModal = () => {
        setDownloadReason('');
        setIsDownloadModalOpen(false);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    // 회의형태 변환 함수
    const getConfTypeName = (confType: string | undefined) => {
        if (!confType) return '-';
        switch (confType) {
            case 'A': return '대면';
            case 'B': return '원격';
            case 'C': return '서면';
            default: return confType;
        }
    };

    // 표시용 데이터 변환
    const displayData = listData.map((item) => ({
        ...item,
        no: item.no || '-',
        cmtType: COMMITTEE_VALUE_TO_LABEL[item.cmtType ?? ''] || item.cmtType || '-',
        cmtName: item.cmtName || '-',
        confName: item.confName || '-',
        confType: getConfTypeName(item.confType),
        confPeriod: item.confPeriodStart && item.confPeriodEnd 
            ? `${item.confPeriodStart.split(' ')[0]} ~ ${item.confPeriodEnd.split(' ')[0]}`
            : item.confPeriodStart 
                ? item.confPeriodStart.split(' ')[0]
                : '-',
        confPlace: item.confPlace || '-',
        ptcpCount: item.ptcpCount !== undefined ? `${item.ptcpCount}명` : '-',
        useAt: USE_AT_VALUE_TO_LABEL[item.useAt ?? ''] || item.useAt || '-',
        regDate: item.regDate || '-',
    }));

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-3">
                    <Button 
                        leftIcon={<ExcelIcon />} 
                        width="w-[120px]" 
                        fontWeight="bold"
                        onClick={handleOpenModal}
                        disabled={isDownloading || listData.length === 0}
                    >
                        {isDownloading ? '처리중...' : '엑셀 저장'}
                    </Button>
                </div>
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
                                redirectUrl={`${ISO.DOMESTIC_CONFERENCE}/${data.no}`} 
                            />
                        ))
                    )}
                </tbody>
            </table>

            <ReasonInputModal 
                type="download" 
                isOpen={isDownloadModalOpen} 
                onClose={handleCloseModal} 
                onSave={handleDownloadWithReason} 
                reason={downloadReason}
                onReasonChange={setDownloadReason}
            />
        </section>
    );
};

export default TableSection;
