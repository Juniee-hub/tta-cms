import { useState } from 'react';
import IconFilter from '@/components/common/icon/icon-filter';

interface SearchFilterProps {
    onSearch: (filters: any) => void;
    onReset: () => void;
    initialFilters: any;
    children: React.ReactNode;
    className?: string;
}

const SearchFilter = ({ onSearch, onReset, initialFilters, children, className = 'relative z-10' }: SearchFilterProps) => {
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className={`mb-4 flex flex-wrap gap-4 ${className}`}>
            <button type="button" className={`tta-btn tta-btn--md ${showFilters ? 'tta-btn-open' : 'tta-btn-secondary'}`} onClick={() => setShowFilters(!showFilters)}>
                <IconFilter />
                {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
            </button>

            {showFilters && (
                <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                    <div className="flex flex-col gap-4">
                        {children}

                        <div className="mt-4 flex justify-end gap-2">
                            <button type="button" className="tta-btn tta-btn--md tta-btn-delete" onClick={onReset}>
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                초기화
                            </button>
                            <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={onSearch}>
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
