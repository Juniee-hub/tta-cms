'use client';

import ComponentsPublication from './publication/components-publication';

const category_list = [];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultParams = {
    mainSection: 35,
    subSection: 44,
    category: null,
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

// {editmode ? 'ICT 융합 표준 프레임워크 상세' : 'ICT 융합 표준 프레임워크 등록'}

const ComponentsConvergenceStandardList = () => {
    return (
        <ComponentsPublication
            defaultParams={defaultParams}
            defaultFilters={defaultFilters}
            fixedFilters={fixedFilters}
            category_list={category_list}
            cols={cols}
            titleModal="ICT 융합 표준 프레임워크"
        />
    );
};

export default ComponentsConvergenceStandardList;
