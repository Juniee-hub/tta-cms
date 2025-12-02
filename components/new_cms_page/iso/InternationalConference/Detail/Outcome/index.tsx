'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import LoadingDialog from '@/components/common/form/Loading';
import Pagination from '@/components/new_cms/common/Pagination';
import { getInterMeetingResultList, MeetingResultListResponse } from '@/services/iso';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

const InternationalConferenceDetailOutcome = () => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { getFileList } = useIsoCmsCommonApi();

    // URL에서 회의 번호 추출
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];

    const currentPage = Number(searchParams?.get('resultPage')) || 1;
    const pageSize = 10;

    const [resultData, setResultData] = useState<MeetingResultListResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fileList, setFileList] = useState<FileInfo[]>([]);

    // 회의 결과 목록 조회
    const fetchResultList = useCallback(async () => {
        if (!meetingNo || meetingNo === 'create') {
            console.log('🔍 [Outcome] 회의 결과 목록 조회 건너뜀 - meetingNo:', meetingNo);
            return;
        }

        console.log('📋 [Outcome] 회의 결과 목록 조회 시작 - meetingNo:', meetingNo, 'currentPage:', currentPage);
        setIsLoading(true);
        try {
            const response = await getInterMeetingResultList({
                no: Number(meetingNo),
                page: currentPage - 1, // API는 0-based 페이지
                size: pageSize,
            });

            console.log('✅ [Outcome] 회의 결과 목록 조회 성공:', response);
            if (response.status === 200 && response.result) {
                setResultData(response.result);
            }
        } catch (error) {
            console.error('❌ [Outcome] 회의 결과 목록 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    }, [meetingNo, currentPage, pageSize]);

    // 파일 업로드 핸들러 (저장 시 리스트 재조회하므로 여기서는 호출하지 않음)
    const handleFileUpload = useCallback(async (fileId: string, fileName: string) => {
        console.log('📤 [Outcome] 파일 업로드 완료:', { fileId, fileName });
        // 저장 버튼 클릭 시 리스트 재조회하므로 여기서는 호출하지 않음
    }, []);

    useEffect(() => {
        fetchResultList();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [meetingNo, currentPage, pageSize]);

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
                groupId="1"
                fileId={meetingNo}
                onFileUpload={handleFileUpload}
            />

            {totalCount > 0 && (
                <section className="mb-6 mt-[18px] flex items-center justify-center">
                    <Pagination
                        currentPage={currentPage}
                        onPageChange={onPageChange}
                        renderCount={10}
                        totalPage={totalCount}
                    />
                </section>
            )}

            <BottomSection onSave={fetchResultList} />
        </>
    );
};

export default InternationalConferenceDetailOutcome;
