import { useState } from 'react';
import IconFilter from '@/components/common/icon/icon-filter';

interface SearchFilterProps {
    onSearch: (filters: any) => void;
    onReset: () => void;
    initialFilters: any;
    children: React.ReactNode;
}

const SearchFilter = ({ onSearch, onReset, initialFilters, children }: SearchFilterProps) => {
    const [showFilters, setShowFilters] = useState(true);

    return (
        <div className="mb-4 flex flex-wrap gap-4">
            <button
                type="button"
                className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                onClick={() => setShowFilters(!showFilters)}
            >
                <IconFilter />
                {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
            </button>

            {showFilters && (
                <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                    <div className="flex flex-col gap-4">
                        {children}
                        
                        <div className="flex justify-end gap-2 mt-4">
                            <button
                                type="button"
                                className="btn btn-outline-danger"
                                onClick={onReset}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                초기화
                            </button>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={onSearch}
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                검색
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchFilter;