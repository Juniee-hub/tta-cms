'use client';

import ComponentsPublication from './publication/components-publication';

const category_list = [];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    // { accessor: 'summary', title: '요약' }, // 핫이슈는 요약 없음
];

const defaultParams = {
    mainSection: 35,
    subSection: 45,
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

// {editmode ? 'ICT 우수표준-핫이슈 상세' : 'ICT 우수표준-핫이슈 등록'}

const ComponentsHotIssuesList = () => {
    return (
        <ComponentsPublication defaultParams={defaultParams} defaultFilters={defaultFilters} fixedFilters={fixedFilters} category_list={category_list} cols={cols} titleModal="ICT 우수표준-핫이슈" />
    );
};

export default ComponentsHotIssuesList;
