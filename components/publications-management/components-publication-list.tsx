'use client';

import ComponentsPublication from './publication/components-publication';

const category_list = [
    { accessor: '', title: '전체', hidden: true },
    { accessor: '47', title: '동향조사', hidden: false },
    { accessor: '48', title: '주간동향', hidden: false },
    { accessor: '49', title: '주간정보', hidden: false },
    { accessor: '50', title: '월간기사', hidden: false },
    { accessor: '51', title: '월간정보', hidden: false },
    { accessor: '52', title: '단신정보', hidden: false },
    { accessor: '53', title: '이슈보고', hidden: false },
    { accessor: '54', title: '월간동향', hidden: false },
];

const cols = [
    { accessor: 'title', title: '제목' },
    { accessor: 'writer', title: '저자' },
    { accessor: 'summary', title: '요약' },
];

const defaultParams = {
    mainSection: 34,
    subSection: 39,
    category: '',
    year: new Date().toISOString().slice(0, 4),
    publishedDate: new Date().toISOString().slice(0, 7),
    title: '',
    writer: '',
    department: '',
    summary: '',
};

const defaultFilters = {
    searchType: '',
    keyword: '',
    category: '',
};

let fixedFilters = defaultFilters;

// {editmode ? ' ICT표준화 동향정보 상세' : ' ICT표준화 동향정보 등록'}

const ComponentsPublicationList = () => {
    return (
        <ComponentsPublication defaultParams={defaultParams} defaultFilters={defaultFilters} fixedFilters={fixedFilters} category_list={category_list} cols={cols} titleModal="ICT표준화 동향정보" />
    );
};

export default ComponentsPublicationList;
