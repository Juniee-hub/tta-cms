'use client';

import ComponentsPublication from './publication/components-publication';

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '56', title: '분석서', hidden: false },
    { accessor: '57', title: '핸드북', hidden: false },
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultParams = {
    mainSection: 35,
    subSection: 43,
    category: 0,
    categoryNm: '',
    year: parseInt(new Date().toISOString().slice(0, 4)),
    publishedDate: new Date().toISOString().slice(0, 7),
    title: '',
    writer: '',
    department: '',
    summary: '',
};

const defaultFilters = {
    searchType: cols[0].accessor,
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

const ComponentsPromotionSystemAnalysisList = () => {
    return (
        <ComponentsPublication
            defaultParams={defaultParams}
            defaultFilters={defaultFilters}
            fixedFilters={fixedFilters}
            category_list={category_list}
            cols={cols}
            titleModal="ICT 표준화 추진체계 분석서"
        />
    );
};

export default ComponentsPromotionSystemAnalysisList;
