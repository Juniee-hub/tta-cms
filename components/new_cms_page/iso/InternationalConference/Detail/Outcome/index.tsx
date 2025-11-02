'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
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
    const fetchResultList = async () => {
        if (!meetingNo || meetingNo === 'create') return;
        
        setIsLoading(true);
        try {
            const response = await getInterMeetingResultList({
                no: Number(meetingNo),
                page: currentPage - 1, // API는 0-based 페이지
                size: pageSize,
            });
            
            if (response.status === 200 && response.result) {
                setResultData(response.result);
            }
        } catch (error) {
            console.error('회의 결과 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // 파일 목록 조회
    const fetchFileList = async () => {
        if (!meetingNo || meetingNo === 'create') return;
        
        try {
            const result = await getFileList({
                groupId: '1', // TODO: 실제 그룹 ID로 교체 필요
                fileId: meetingNo,
            });
            if (result.files) {
                setFileList(result.files);
            }
        } catch (error) {
            console.error('파일 목록 조회 실패:', error);
        }
    };

    useEffect(() => {
        fetchResultList();
        fetchFileList();
    }, [meetingNo, currentPage]);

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
                    <Pagination
                        currentPage={currentPage}
                        onPageChange={onPageChange}
                        renderCount={10}
                        totalPage={totalCount}
                    />
                </section>
            )}
            
            <BottomSection />
        </>
    );
};

export default InternationalConferenceDetailOutcome;
