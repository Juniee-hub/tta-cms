'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ContributionArticleDetail from './Detail';
import { domesticConferenceApi } from '../../api/domesticConference';
import LoadingDialog from '@/components/common/form/Loading';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

export interface SearchType {
    searchValue: string;
}

interface Props {
    no?: string;
}

const DomesticConferenceDetailContributionArticle = ({ no }: Props) => {
    const pathname = usePathname();
    const pathParts = pathname.split('/');
    const meetingNo = no || pathParts[pathParts.length - 1];
    const { getFileList } = useIsoCmsCommonApi();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [isCreate, setIsCreate] = useState(false);
    const [contributionList, setContributionList] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [fileList, setFileList] = useState<FileInfo[]>([]);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    // 기고서 목록 조회
    const fetchContributionList = useCallback(async () => {
        if (!meetingNo || meetingNo === 'create') {
            console.log('🔍 [ContributionArticle] 기고서 목록 조회 건너뜀 - meetingNo:', meetingNo);
            return;
        }

        console.log('📋 [ContributionArticle] 기고서 목록 조회 시작 - meetingNo:', meetingNo);
        setIsLoading(true);
        try {
            const response = await domesticConferenceApi.getMeetingContributionList({
                tbCbConfRef: meetingNo,
                ctbType: 'A',
                ctbGubun: 'A',
                page: currentPage - 1,
                size: 10,
            });
            console.log('✅ [ContributionArticle] 기고서 목록 조회 성공:', response);
            if (response) {
                setContributionList(response.contributionList?.content || []);
            }
        } catch (error) {
            console.error('❌ [ContributionArticle] 기고서 목록 조회 실패:', error);
        } finally {
            setIsLoading(false);
        }
    }, [meetingNo, currentPage]);

    // 파일 목록 조회
    const fetchFileList = useCallback(async () => {
        if (!meetingNo || meetingNo === 'create') return;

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
    }, [meetingNo, getFileList]);

    useEffect(() => {
        fetchContributionList();
        fetchFileList();
    }, [fetchContributionList, fetchFileList]);

    const onSubmit = useCallback(() => {
        fetchContributionList();
    }, [fetchContributionList]);

    if (isCreate) {
        return <ContributionArticleDetail isCreate={isCreate} />;
    }

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    const totalCount = contributionList.length;

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={totalCount} listData={contributionList} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={totalCount}
                setIsCreate={setIsCreate}
            />
        </>
    );
};

export default DomesticConferenceDetailContributionArticle;
