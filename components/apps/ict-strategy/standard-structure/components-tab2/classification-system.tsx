import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import Select from 'react-select';

interface RoadmapData {
    classification: string;
    organization: string;
    number: string;
    name: string;
    contents: string;
    url: string;
    option: string;
    service: string;
    unique: string;
    order: boolean;
}

const rowData = [
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 1',
        contents: '예시 주요내용 1',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: false,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 2',
        contents: '예시 주요내용 2',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: true,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 3',
        contents: '예시 주요내용 3',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: false,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 4',
        contents: '예시 주요내용 4',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: true,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 5',
        contents: '예시 주요내용 5',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: false,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 6',
        contents: '예시 주요내용 6',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: true,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 7',
        contents: '예시 주요내용 7',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: false,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 8',
        contents: '예시 주요내용 8',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: true,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 9',
        contents: '예시 주요내용 9',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: false,
    },
    {
        classification: '개념/정의',
        organization: 'TTA PG502',
        number: 'TTAE OT-12.0017',
        name: '예시 표준명 10',
        contents: '예시 주요내용 10',
        url: '-',
        option: '2015',
        service: '-',
        unique: '1711193478 | 1711193479',
        order: true,
    },
];

const options1 = [
    { value: 'orange', label: '인공지능' },
    { value: 'white', label: '인공지능' },
    { value: 'purple', label: '인공지능' },
];
const options2 = [
    { value: 'orange', label: '인공지능 기반' },
    { value: 'white', label: '인공지능 기반' },
    { value: 'purple', label: '인공지능 기반' },
];
const options3 = [
    { value: 'orange', label: '인지' },
    { value: 'white', label: '인공지능' },
    { value: 'purple', label: '인공지능' },
];
const options4 = [
    { value: 'orange', label: '시각지능' },
    { value: 'white', label: '인공지능' },
    { value: 'purple', label: '인공지능' },
];
const options5 = [
    { value: 'orange', label: '행동인식' },
    { value: 'white', label: '인공지능' },
    { value: 'purple', label: '인공지능' },
];
const options6 = [
    { value: 'orange', label: '분류정보없음' },
    { value: 'white', label: '인공지능' },
    { value: 'purple', label: '인공지능' },
];

type ClassificationSystemProp = {
    onBack: () => void;
    onBackSearch: () => void;
};

const ClassificationSystem = ({ onBack, onBackSearch }: ClassificationSystemProp) => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [editRow, setEditRow] = useState<number | null>(null);
    const [editedValue, setEditedValue] = useState('');

    const [recordsData, setRecordsData] = useState(rowData);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData(rowData.slice(from, to));
    }, [page, pageSize]);

    const handleDeleteRow = (index: number) => {
        const updatedData = recordsData.filter((_, i) => i !== index);
        setRecordsData(updatedData);
    };

    const swapRows = (index1: number, index2: number) => {
        if (index2 < 0 || index2 >= recordsData.length) return;
        const updatedData = [...recordsData];
        [updatedData[index1], updatedData[index2]] = [updatedData[index2], updatedData[index1]];
        setRecordsData(updatedData);
    };

    return (
        <div className="pt-5">
            <h2 className="mb-4 text-lg font-semibold">데이터 수정</h2>
            <div className="relative z-40 mb-5 flex w-full items-center justify-between">
                <div className="flex items-center gap-4">
                    <label htmlFor="" className="shrink-0">
                        분류체계
                    </label>
                    <div className="flex gap-2">
                        <Select defaultValue={options1[0]} options={options1} isSearchable={false} />
                        <Select defaultValue={options2[0]} options={options2} isSearchable={false} />
                        <Select defaultValue={options3[0]} options={options3} isSearchable={false} />
                        <Select defaultValue={options4[0]} options={options4} isSearchable={false} />
                        <Select defaultValue={options5[0]} options={options5} isSearchable={false} />
                        <Select defaultValue={options6[0]} options={options6} isSearchable={false} />
                    </div>
                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white">
                        검색
                    </button>
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={onBackSearch} className="btn btn-dark">
                        표준번호로 검색
                    </button>
                    <button type="button" className="btn btn-primary">
                        분류체계 선택
                    </button>
                </div>
            </div>
            <div className="datatables">
                <DataTable
                    className="table-hover whitespace-nowrap"
                    records={recordsData}
                    columns={[
                        { accessor: 'classification', title: '표준분류', textAlign: 'center' },
                        { accessor: 'organization', title: '표준화기구', textAlign: 'center' },
                        { accessor: 'number', title: '표준번호', textAlign: 'center' },
                        { accessor: 'name', title: '표준명', textAlign: 'center' },
                        { accessor: 'contents', title: '주요내용', textAlign: 'center' },
                        { accessor: 'url', title: '표준URL', textAlign: 'center' },
                        { accessor: 'option', title: '채낵연도', textAlign: 'center' },
                        { accessor: 'service', title: '융합서비스', textAlign: 'center' },
                        {
                            accessor: 'unique',
                            title: '과제고유번호',
                            textAlign: 'center',
                            render: (row, index) =>
                                editRow === index ? <input type="text" value={editedValue} onChange={(e) => setEditedValue(e.target.value)} className="border px-2 py-1" /> : <span>{row.unique}</span>,
                        },
                        {
                            accessor: 'order',
                            title: '순서',
                            textAlign: 'center',
                            render: (record, index) => (
                                <div className="flex items-center justify-center gap-2">
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => swapRows(index, index - 1)} disabled={index === 0}>
                                        ↑
                                    </button>
                                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => swapRows(index, index + 1)} disabled={index === recordsData.length - 1}>
                                        ↓
                                    </button>
                                </div>
                            ),
                        },
                        {
                            accessor: 'actions',
                            title: '관리',
                            render: (row, index) => (
                                <div className="flex gap-1">
                                    <button
                                        type="button"
                                        className={`btn ${editRow === index ? 'btn-secondary' : 'btn-success'} mx-auto text-nowrap`}
                                        onClick={() => {
                                            if (editRow === index) {
                                                setEditRow(null);
                                            } else {
                                                setEditRow(index);
                                                setEditedValue(row.unique);
                                            }
                                        }}
                                    >
                                        {editRow === index ? '취소' : '수정'}
                                    </button>
                                    <button type="button" className="btn btn-danger mx-auto text-nowrap" onClick={() => handleDeleteRow(index)}>
                                        삭제
                                    </button>
                                </div>
                            ),
                            textAlign: 'center',
                        },
                    ]}
                    totalRecords={rowData.length}
                    recordsPerPage={pageSize}
                    page={page}
                    onPageChange={(p) => setPage(p)}
                    minHeight={250}
                    paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                />
            </div>
            <div className="mt-5 flex justify-center">
                <button className="btn btn-primary" onClick={onBack}>
                    확인
                </button>
            </div>
        </div>
    );
};

export default ClassificationSystem;
