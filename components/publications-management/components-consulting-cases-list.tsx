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
    subSection: 41,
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

// {editmode ? '표준해설서-자문사례집 상세' : '표준해설서-자문사례집 등록'}

const ComponentsConsultingCasesList = () => {
    return (
        <ComponentsPublication defaultParams={defaultParams} defaultFilters={defaultFilters} fixedFilters={fixedFilters} category_list={category_list} cols={cols} titleModal="표준해설서-자문사례집" />
    );
};
export default ComponentsConsultingCasesList;
