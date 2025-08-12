import { useState } from 'react';
import SearchSection from './SearchSection';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import ContributionArticleDetail from './Detail';

export interface SearchType {
    searchValue: string;
}

const InternationalConferenceDetailContributionArticle = () => {
    const [searchState, setSearchState] = useState<SearchType>({
        searchValue: '',
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [isCreate, setIsCreate] = useState(false);

    const handleSearchChange = (key: keyof SearchType, value: string) => {
        setSearchState((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    const onPageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber++);
    };

    // TODO: 추후 검색 기능 추가 시 사용
    const onSubmit = () => {
        // console.log(searchState);
    };

    if (isCreate) {
        return <ContributionArticleDetail isCreate={isCreate} />;
    }

    return (
        <>
            <SearchSection searchState={searchState} onSearchChange={handleSearchChange} onSubmit={onSubmit} />
            <TableSection totalCount={0} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} setIsCreate={setIsCreate} />
        </>
    );
};

export default InternationalConferenceDetailContributionArticle;
