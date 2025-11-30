import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import LoadingDialog from '@/components/common/form/Loading';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISO } from '@/constants/routes';
import { InternationalMeetingItem } from './api/internationalConference';
import { useDownloadInternationalMeetingScheduleExcel, useDownloadInternationalStandardMeetingExcel } from './hooks/useInternationalConference';
import { useIsoCmsCommonApi } from '../common/api';
import { SearchType } from '.';
import { PlusIcon } from '@radix-ui/react-icons';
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

const COMMITTEE_VALUE_TO_LABEL: Record<string, string> = {
    A: 'JTC1',
    B: 'ISO',
    C: 'IEC',
};

const USE_AT_VALUE_TO_LABEL: Record<string, string> = {
    Y: '사용',
    N: '미사용',
};

const TableSection = ({ listData, totalCount, isLoading, searchParams }: Props) => {
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false); // 국제 회의 일정
    const [isStandardModalOpen, setIsStandardModalOpen] = useState(false); // 국제 표준화 위원회
    const [isDownloading, setIsDownloading] = useState(false);
    const [scheduleReason, setScheduleReason] = useState('');
    const [standardReason, setStandardReason] = useState('');

    const { insertDownloadReason } = useIsoCmsCommonApi();
    const { mutate: downloadScheduleExcel } = useDownloadInternationalMeetingScheduleExcel();
    const { mutate: downloadStandardExcel } = useDownloadInternationalStandardMeetingExcel();

    // 국제 회의 일정 다운로드 (파라미터 없음)
    const handleScheduleDownload = async () => {
        const reason = scheduleReason.trim();
        if (!reason) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            await insertDownloadReason({
                menu: '전체 국제회의',
                title: '국제 회의 일정',
                downReason: reason,
                workCode: 'E',
            });

            downloadScheduleExcel(undefined, {
                onSuccess: () => {
                    setIsScheduleModalOpen(false);
                    setIsDownloading(false);
                    setScheduleReason('');
                },
                onError: () => {
                    setIsDownloading(false);
                },
            });
        } catch (error) {
            console.error('❌ 다운로드 사유 저장 실패:', error);
            alert('다운로드 사유 저장에 실패했습니다.');
            setIsDownloading(false);
        }
    };

    // 국제 표준화 위원회 다운로드 (검색 조건 포함)
    const handleStandardDownload = async () => {
        const reason = standardReason.trim();
        if (!reason) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            await insertDownloadReason({
                menu: '전체 국제회의',
                title: '국제 표준화 위원회',
                downReason: reason,
                workCode: 'E',
            });

            downloadStandardExcel(
                {
                    searchValue1: searchParams.searchValue1,
                    searchValue2: searchParams.searchValue2,
                    searchValue3: searchParams.searchValue3,
                    searchKeyword: searchParams.searchKeyword,
                },
                {
                    onSuccess: () => {
                        setIsStandardModalOpen(false);
                        setIsDownloading(false);
                        setStandardReason('');
                    },
                    onError: () => {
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
            cmtType: COMMITTEE_VALUE_TO_LABEL[item.cmtType ?? ''] || item.cmtType || '-',
            cmtName: item.cmtName || '-',
            confName: item.confName || '-',
            date: item.confPeriodStart && item.confPeriodEnd
                ? `${formatDate(item.confPeriodStart)} ~ ${formatDate(item.confPeriodEnd)}`
                : item.confPeriodStart
                    ? formatDate(item.confPeriodStart)
                    : '-',
            confType: getConfTypeName(item.confType),
            confAreaRef: item.confAreaRef || '-',
            cityName: item.cityName || '-',
            wgName: item.wgName || '-',
            ptcpCount: item.ptcpCount !== undefined ? item.ptcpCount : 0,
            useAt: USE_AT_VALUE_TO_LABEL[item.useAt ?? ''] || item.useAt || '-',
            regDate: formatDate(item.regDate),
        };
    });

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
                <div className="flex gap-[10px]">
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        onClick={() => setIsScheduleModalOpen(true)}
                        disabled={isDownloading}
                    >
                        {isDownloading ? '처리중...' : '국제 회의 일정'}
                    </Button>
                    <Button
                        width="w-[130px]"
                        fontWeight="bold"
                        variant="deepBlue"
                        onClick={() => setIsStandardModalOpen(true)}
                        disabled={isDownloading}
                    >
                        {isDownloading ? '처리중...' : '국제 표준화 위원회'}
                    </Button>
                    <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.INTERNATIONAL_CONFERENCE_CREATE}`}>
                        일정 등록
                    </LinkButton>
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
                                redirectUrl={`${ISO.INTERNATIONAL_CONFERENCE}/${data.no}`}
                            />
                        ))
                    )}
                </tbody>
            </table>

            {/* 국제 회의 일정 다운로드 모달 */}
            <ReasonInputModal
                type="download"
                isOpen={isScheduleModalOpen}
                onClose={() => setIsScheduleModalOpen(false)}
                onSave={handleScheduleDownload}
                reason={scheduleReason}
                onReasonChange={setScheduleReason}
            />

            {/* 국제 표준화 위원회 다운로드 모달 */}
            <ReasonInputModal
                type="download"
                isOpen={isStandardModalOpen}
                onClose={() => setIsStandardModalOpen(false)}
                onSave={handleStandardDownload}
                reason={standardReason}
                onReasonChange={setStandardReason}
            />
        </section>
    );
};

export default TableSection;
