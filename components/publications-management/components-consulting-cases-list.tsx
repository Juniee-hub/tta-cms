'use client';

import ComponentsPublication from './publication/components-publication';
import { useEffect, useState } from 'react';
import { useApiPortals } from '@/services/portals';

interface Category {
    accessor: string;
    title: string;
    hidden: boolean;
}

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultParams = {
    mainSection: 35,
    subSection: 41,
    category: 0,
    categoryNm: '',
    year: parseInt(new Date().toISOString().slice(0, 4)),
    publishedDate: new Date().toISOString().split("T")[0],
    title: '',
    writer: '',
    department: '',
    summary: '',
    pinnedFlag: 'N' as 'Y' | 'N',
    htmlDirPath:''
};

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsConsultingCasesList = () => {
    const { postGetPublicationCategory } = useApiPortals();
    const [categoryList, setCategoryList] = useState<Category[]>([]);

    useEffect(() => {
        const fetchCategoryList = async () => {
            const response = await postGetPublicationCategory({ subSectionId: 41 });
            
            if (response.length > 0) {
                const categoryList = [
                    { accessor: '', title: '전체', hidden: true },
                    ...response
                    .sort((a, b) => a.displayOrder - b.displayOrder)
                    .map((category) => ({
                        accessor: category.categoryId.toString(),
                        title: category.categoryNm,
                        hidden: false,
                    }))
                ];

                setCategoryList(categoryList);
            } else {
                setCategoryList([]);
            }
        };

        fetchCategoryList();
        
    }, []);

    return (
        <ComponentsPublication
            defaultParams={defaultParams}
            defaultFilters={defaultFilters}
            fixedFilters={fixedFilters}
            category_list={categoryList}
            cols={cols}
            titleModal="표준해설서-자문사례집"
        />
    );
};
export default ComponentsConsultingCasesList;
