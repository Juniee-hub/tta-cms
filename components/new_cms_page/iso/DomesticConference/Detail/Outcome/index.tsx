'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import SubTableSection from '../SubTableSection';
import BottomSection from './BottomSection';
import LoadingDialog from '@/components/common/form/Loading';
import Pagination from '@/components/new_cms/common/Pagination';
import { domesticConferenceApi } from '../../api/domesticConference';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

interface Props {
    no?: string;
}

const DomesticConferenceDetailOutcome = ({ no }: Props) => {
    const pathname = usePathname();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { getFileList } = useIsoCmsCommonApi();

    // URL에서 회의 번호 추출
    const pathParts = pathname.split('/');
    const meetingNo = no || pathParts[pathParts.length - 1];

    const currentPage = Number(searchParams?.get('resultPage')) || 1;
    const pageSize = 10;

    const [resultData, setResultData] = useState<any | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fileList, setFileList] = useState<FileInfo[]>([]);
    const [uploadedGroupId, setUploadedGroupId] = useState<string | null>(null);


    useEffect(() => {
        const fetchData = async () => {
            if (!meetingNo || meetingNo === 'create') return;

            // 회의 결과 목록 조회
            console.log('📋 [Outcome] 회의 결과 목록 조회 시작 - meetingNo:', meetingNo);
            setIsLoading(true);
            try {
                const response = await domesticConferenceApi.getMeetingResultList(Number(meetingNo));
                console.log('✅ [Outcome] 회의 결과 목록 조회 성공:', response);
                if (response) {
                    setResultData(response);
                }
            } catch (error) {
                console.error('❌ [Outcome] 회의 결과 목록 조회 실패:', error);
            } finally {
                setIsLoading(false);
            }

            // 파일 목록 조회
            try {
                const result = await getFileList({
                    groupId: '1',
                    fileId: meetingNo,
                });
                if (result.files) {
                    setFileList(result.files);
                }
            } catch (error) {
                console.error('파일 목록 조회 실패:', error);
            }
        };

        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [meetingNo]);

    // 페이지 변경 핸들러
    const onPageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams?.toString());
        params.set('resultPage', pageNumber.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    // 파일 업로드 핸들러
    const handleFileUpload = useCallback(async (fileInfo: { fileId: string; groupId?: string; fileName?: string }) => {
        if (fileInfo.groupId) {
            setUploadedGroupId(fileInfo.groupId);
        }
        // 파일 업로드 후 회의 결과 목록 다시 조회 (로딩 표시 없이, create 모드가 아닐 때만)
        if (meetingNo && meetingNo !== 'create') {
            try {
                const response = await domesticConferenceApi.getMeetingResultList(Number(meetingNo));
                if (response) {
                    setResultData(response);
                }
            } catch (error) {
                console.error('❌ [Outcome] 회의 결과 목록 조회 실패:', error);
            }
        }
    }, [meetingNo]);

    const handleSave = useCallback(async () => {
        if (!meetingNo || meetingNo === 'create') return;

        try {
            const response = await domesticConferenceApi.getMeetingResultList(Number(meetingNo));
            if (response) {
                setResultData(response);
            }
        } catch (error) {
            console.error('❌ [Outcome] 회의 결과 목록 조회 실패:', error);
        }
    }, [meetingNo]);

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    // API 응답 구조: { status: 200, result: [{ fileId, fileName, groupId }] } 또는 { meetingResultList: { content: [...] } }
    const listData = resultData?.result || resultData?.meetingResultList?.content || resultData?.content || [];
    const totalCount = Array.isArray(listData) ? listData.length : (resultData?.meetingResultList?.totalElements || resultData?.totalElements || 0);

    return (
        <>
            <SubTableSection
                type="outcome"
                title="회의 결과 첨부파일"
                data={listData}
                totalCount={totalCount}
                groupId={uploadedGroupId || '1'}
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

            <BottomSection
                no={meetingNo}
                uploadedGroupId={uploadedGroupId}
                onSave={handleSave}
            />
        </>
    );
};

export default DomesticConferenceDetailOutcome;
