import { useState, useMemo } from 'react';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ContributionArticleDetail from './Detail';
import { useMeetingContributionList } from '../../hooks/useDomesticConference';
import LoadingDialog from '@/components/common/form/Loading';

export interface SearchType {
    searchValue: string;
}

interface Props {
    no?: string;
}

const DomesticConferenceDetailContributionArticle = ({ no }: Props) => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [isCreate, setIsCreate] = useState(false);
    const pageSize = 10;

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    // API 파라미터
    const apiParams = useMemo(
        () => ({
            tbCbConfRef: no || '',
            ctbType: 'A',
            ctbGubun: 'A',
            page: currentPage - 1,
            size: pageSize,
        }),
        [no, currentPage, pageSize]
    );

    const { data: contributionData, isLoading } = useMeetingContributionList(apiParams, !!no);

    if (isCreate) {
        return <ContributionArticleDetail isCreate={isCreate} />;
    }

    if (isLoading) return <LoadingDialog isLoading={true} />;

    const totalCount = contributionData?.contributionList?.totalElements || 0;
    const listData = contributionData?.contributionList?.content || [];

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={totalCount} listData={listData} />
            <BottomSection 
                currentPage={currentPage} 
                onPageChange={onPageChange} 
                renderCount={10} 
                totalCount={totalCount}
                pageSize={pageSize}
                setIsCreate={setIsCreate} 
            />
        </>
    );
};

export default DomesticConferenceDetailContributionArticle;
