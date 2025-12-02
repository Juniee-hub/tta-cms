import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ContributionArticleDetail from './Detail';
import { getMeetingContributionList, ContributionListItem } from '@/services/iso';
import LoadingDialog from '@/components/common/form/Loading';
import { useIsoCmsCommonApi, FileInfo } from '@/components/new_cms_page/iso/common/api';

export interface SearchType {
    searchValue: string;
}

const InternationalConferenceDetailContributionArticle = () => {
    const pathname = usePathname();
    const pathParts = pathname.split('/');
    const meetingNo = pathParts[pathParts.length - 1];
    const { getFileList } = useIsoCmsCommonApi();

    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [isCreate, setIsCreate] = useState(false);
    const [contributionList, setContributionList] = useState<ContributionListItem[]>([]);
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


    useEffect(() => {
        if (!meetingNo || meetingNo === 'create') return;

        // 기고서 목록 조회
        const fetchContributionList = async () => {
            console.log('📋 [ContributionArticle] 기고서 목록 조회 시작 - meetingNo:', meetingNo);
            setIsLoading(true);
            try {
                const response = await getMeetingContributionList(Number(meetingNo), 'A', 'A');
                console.log('✅ [ContributionArticle] 기고서 목록 조회 성공:', response);
                if (response.status === 200 && response.result) {
                    setContributionList(response.result.contributionList || []);
                }
            } catch (error) {
                console.error('❌ [ContributionArticle] 기고서 목록 조회 실패:', error);
            } finally {
                setIsLoading(false);
            }
        };

        // 파일 목록 조회
        const fetchFileList = async () => {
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

        fetchContributionList();
        fetchFileList();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [meetingNo]);

    const onSubmit = useCallback(() => {
        if (!meetingNo || meetingNo === 'create') return;

        setIsLoading(true);
        const fetchContributionList = async () => {
            try {
                const response = await getMeetingContributionList(Number(meetingNo), 'A', 'A');
                if (response.status === 200 && response.result) {
                    setContributionList(response.result.contributionList || []);
                }
            } catch (error) {
                console.error('❌ [ContributionArticle] 기고서 목록 조회 실패:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchContributionList();
    }, [meetingNo]);

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

    if (isCreate) {
        return <ContributionArticleDetail isCreate={isCreate} />;
    }

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={contributionList.length} data={contributionList} />
            <BottomSection
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={10}
                totalCount={contributionList.length}
                setIsCreate={setIsCreate}
            />
        </>
    );
};

export default InternationalConferenceDetailContributionArticle;
