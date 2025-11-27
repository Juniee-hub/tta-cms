import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { ISO } from '@/constants/routes';
import { downloadInternationalChairGroupExcel } from './api';
import { useToast } from '@/hooks/use-toast';
import type { TapType, SearchType } from './index';

interface Props {
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    totalCount: number;
    pageSize: number;
    currentTap: TapType;
    searchState: SearchType;
}

// 탭을 API 파라미터로 변환
const TAP_TO_API_VALUE: Record<TapType, string> = {
    JTC1: 'A',
    ISO: 'B',
    IEC: 'C',
};

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, pageSize, currentTap, searchState }: Props) => {
    const { toast } = useToast();
    const [isDownloadingChairGroup, setIsDownloadingChairGroup] = useState(false);
    const [isDownloadingCommittee, setIsDownloadingCommittee] = useState(false);
    const totalPages = Math.ceil(totalCount / pageSize);

    const handleDownloadInternationalChairGroup = async () => {
        if (isDownloadingChairGroup) return;

        setIsDownloadingChairGroup(true);

        try {
            const blob = await downloadInternationalChairGroupExcel({
                tabPos3: TAP_TO_API_VALUE[currentTap],
                searchValue1: searchState.searchValue1,
                searchKeyword: searchState.searchKeyword,
                searchValue2: searchState.searchValue2,
            });

            // Blob을 다운로드 링크로 변환
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `국제의장단_목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            toast({
                title: '성공',
                description: '국제의장단 목록이 다운로드되었습니다.',
            });
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || '엑셀 다운로드에 실패했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsDownloadingChairGroup(false);
        }
    };

    const handleDownloadSpecializedCommittee = async () => {
        if (isDownloadingCommittee) return;

        setIsDownloadingCommittee(true);

        try {
            const blob = await downloadInternationalChairGroupExcel({
                tabPos3: TAP_TO_API_VALUE[currentTap],
                searchValue1: searchState.searchValue1,
                searchKeyword: searchState.searchKeyword,
                searchValue2: searchState.searchValue2,
            });

            // Blob을 다운로드 링크로 변환
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `국제표준화위원회_목록_${new Date().toISOString().split('T')[0]}.xlsx`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            toast({
                title: '성공',
                description: '국제 표준화 위원회 목록이 다운로드되었습니다.',
            });
        } catch (error: any) {
            toast({
                title: '오류',
                description: error.message || '엑셀 다운로드에 실패했습니다.',
                variant: 'destructive',
            });
        } finally {
            setIsDownloadingCommittee(false);
        }
    };

    return (
        <section className="mt-[34px] flex justify-between self-stretch">
            <div className="w-96" />
            <Pagination
                totalPage={totalPages}
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={renderCount}
            />
            <div className="flex gap-[10px]">
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    onClick={handleDownloadInternationalChairGroup}
                    disabled={isDownloadingChairGroup}
                >
                    {isDownloadingChairGroup ? '다운로드 중...' : '국제 의장단'}
                </Button>
                <Button
                    width="w-[130px]"
                    fontWeight="bold"
                    variant="deepBlue"
                    onClick={handleDownloadSpecializedCommittee}
                    disabled={isDownloadingCommittee}
                >
                    {isDownloadingCommittee ? '다운로드 중...' : '국제 표준화 위원회'}
                </Button>
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.SPECIALIZED_COMMITTEE_CREATE}`}>
                    신규 등록
                </LinkButton>
            </div>
        </section>
    );
};

export default BottomSection;