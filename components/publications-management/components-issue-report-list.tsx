'use client';

import ComponentsPublication from './publication/components-publication';

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '59', title: '주간정보', hidden: false },
    { accessor: '60', title: '분석보고서', hidden: false },
    { accessor: '61', title: '이슈보고서', hidden: false },
    { accessor: '62', title: '데이터', hidden: false },
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultParams = {
    mainSection: 35,
    subSection: 42,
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

// {editmode ? ' 상세' : '이슈리포트 등록'}

const ComponentsIssueReportList = () => {
    return <ComponentsPublication defaultParams={defaultParams} defaultFilters={defaultFilters} fixedFilters={fixedFilters} category_list={category_list} cols={cols} titleModal="이슈리포트" />;
};

export default ComponentsIssueReportList;
