'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import { useInterMeetingResultList } from '../../hooks/useInternationalConference';
import LoadingDialog from '@/components/common/form/Loading';
import PaginationButtons from '@/components/new_cms/common/pagination/PaginationButtons';

const InternationalConferenceDetailOutcome = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    
    // URL에서 회의 번호 추출
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];
    
    const currentPage = Number(searchParams?.get('resultPage')) || 1;
    const pageSize = 10;

    // API 호출 파라미터
    const apiParams = useMemo(
        () => ({
            no: meetingNo,
            page: currentPage - 1, // 0-based
            size: pageSize,
        }),
        [meetingNo, currentPage, pageSize]
    );

    // 회의 결과 목록 조회
    const { data: resultData, isLoading } = useInterMeetingResultList(apiParams, !!meetingNo);

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('resultPage', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    const listData = resultData?.interMeetingResultList?.content || [];
    const totalCount = resultData?.interMeetingResultList?.totalElements || 0;

    return (
        <>
            <SubTableSection 
                type="outcome" 
                title="회의 결과 첨부파일" 
                data={listData}
                totalCount={totalCount}
            />
            
            {totalCount > 0 && (
                <section className="mb-6 mt-[18px] flex items-center justify-center">
                    <PaginationButtons
                        currentPage={currentPage}
                        onPageChange={onPageChange}
                        renderCount={10}
                        totalCount={totalCount}
                        pageSize={pageSize}
                    />
                </section>
            )}
            
            <BottomSection />
        </>
    );
};

export default InternationalConferenceDetailOutcome;
