import { DataTable } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import Select from 'react-select';
import { useApiPortals } from '@/services/icts';
import { ModelDropDownResponse, LevelDropDownResponse, LevelEntrysResponse } from '@/types/icts/types';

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

type LevelEntry = {
    entryId: number;
    levelId: number;
    categoryName: string;
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    fusionService: number;
    displayOrder: number;
}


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

    const [recordsData, setRecordsData] = useState<LevelEntrysResponse>([]);
    const [modelDropDown, setModelDropDown] = useState<ModelDropDownResponse>([]);
    const [levelDropDown, setLevelDropDown] = useState<LevelDropDownResponse>([]);

    const [modelvalue, setModelValue] = useState<number>(0);
    const [levelvalue, setLevelValue] = useState<number>(0);
    const { getModelDropDown, getLevelDropDown, getLevelEntrys } = useApiPortals();

    // useEffect(() => {
    //     setPage(1);
    // }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData(rowData.slice(from, to));
    // }, [page, pageSize]);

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

    const GetModelClassification = async () => {
        try {
            const response = await getModelDropDown({
                upCodeId: 112,
            });
            
            setModelDropDown(response);

        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };

    const GetLevelDropDown = async (modelvalue: number) => {
        try {
            const response = await getLevelDropDown({
                modelId: modelvalue,
                lv: 1,
                upLevelId: null,
            });
            
            setLevelDropDown(response);
            
        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };

    const GetLevelEntrys = async (levelvalue: number) => {
        try {
            const response = await getLevelEntrys({
                levelId: 15399,
                // levelId: levelvalue,
            });
            
            if (response) {
                setRecordsData(response);
            }
            
        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };
    
    useEffect(() => {
        GetModelClassification();
    }, []);
    
    useEffect(() => {
        if (modelvalue > 0) {
            GetLevelDropDown(modelvalue);
        }
    }, [modelvalue]);

    // useEffect(() => {
    //     if (levelvalue > 0) {
    //         GetLevelEntrys(levelvalue);
    //     }
    // }, [levelvalue]);

    const dropdown_model = modelDropDown.map(item => ({
        value: String(item.modelId),
        label: item.techDivName
    }));

    const dropdown_level = levelDropDown.map(item => ({
        value: String(item.levelId),
        label: item.name
    }));
    
    
    return (
        <div className="pt-5">
            <h2 className="mb-4 text-lg font-semibold">데이터 수정</h2>
            <div className="relative z-40 mb-5 flex w-full items-center justify-between">
                <div className="flex items-center gap-4">
                    <label htmlFor="" className="shrink-0">
                        분류체계
                    </label>
                    <div className="flex gap-2">
                        <Select 
                            defaultValue={{ value: '', label: '1차 분류값을 선택하세요' }}
                            options={dropdown_model} 
                            isSearchable={false} 
                            onChange={(e) => { 
                                if (e) {
                                    if (Number(e?.value) !== modelvalue) {
                                        setLevelDropDown([]);
                                    }
                                    setModelValue(Number(e?.value));
                                }
                            }}
                            styles={{
                                control: (base) => ({
                                    ...base,
                                    minWidth: '150px', // 텍스트 크기에 맞는 최소 너비 설정
                                    textAlign: 'center', // 텍스트 중심으로 정렬
                                }),
                            }}
                        />

                        {levelDropDown.length > 0 && (
                            <Select 
                                defaultValue={{ value: '', label: '2차 분류값을 선택하세요' }}
                                options={dropdown_level}
                                isSearchable={false} 
                                onChange={(e) => {
                                    if (e) {
                                        setLevelValue(Number(e.value));
                                    }
                                }}
                                styles={{
                                    control: (base) => ({
                                        ...base,
                                        minWidth: '150px', // 텍스트 크기에 맞는 최소 너비 설정
                                        textAlign: 'center', // 텍스트 중심으로 정렬
                                    }),
                                }}
                            />
                        )}
                        
                        {/* <Select defaultValue={options2[0]} options={options2} isSearchable={false} />
                        <Select defaultValue={options3[0]} options={options3} isSearchable={false} />
                        <Select defaultValue={options4[0]} options={options4} isSearchable={false} />
                        <Select defaultValue={options5[0]} options={options5} isSearchable={false} />
                        <Select defaultValue={options6[0]} options={options6} isSearchable={false} /> */}
                    </div>
                    <button 
                        type="button" 
                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white"
                        onClick={() => GetLevelEntrys(levelvalue)}
                    >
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
                        {
                            accessor: 'levelId',
                            title: '표준분류',
                            textAlign: 'center',
                            cellsClassName: 'bg-gray-100',
                            render: (row: LevelEntry) => (
                                <div className="bg-gray-100" style={{ lineHeight: '1.5', minWidth: '150px' }}>
                                    {row.categoryName || '-'}
                                </div>
                            ),
                        },
                        {
                            accessor: 'stdOrg',
                            title: '표준화기구',
                            textAlign: 'center',
                            render: (row: LevelEntry) => {
                                let stdOrgValue = row.stdOrg || '';
                                if (stdOrgValue.endsWith(' ')) {
                                    stdOrgValue = stdOrgValue.trim(); // 마지막 공백 제거
                                }
                                return (
                                    <div
                                        className="w-full overflow-auto"
                                        contentEditable
                                        suppressContentEditableWarning={true}
                                        onBlur={(e) => {
                                            const updatedRecords = recordsData.map((record) =>
                                                record.entryId === row.entryId ? { ...record, stdOrg: e.target.innerText } : record
                                            );
                                            setRecordsData(updatedRecords);
                                        }}
                                    >
                                        {stdOrgValue}
                                    </div>
                                );
                            }
                        },
                        { 
                            accessor: 'stdNum',
                            title: '표준번호',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    className="w-full overflow-auto"
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdNum: e.target.innerText } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.stdNum || ''}
                                </div>
                            )
                        },
                        { 
                            accessor: 'stdName',
                            title: '표준명',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    className="w-full overflow-auto"
                                    style={{ lineHeight: '1.5', minWidth: '150px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdName: e.target.innerText } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.stdName || ''}
                                </div>
                            )
                        },
                        { 
                            accessor: 'stdDesc',
                            title: '주요내용',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    style={{ lineHeight: '1.5', minWidth: '150px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdDesc: e.target.innerText } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.stdDesc || ''}
                                </div>
                            )
                        },
                        { 
                            accessor: 'url',
                            title: '표준URL',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    style={{ lineHeight: '1.5' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, url: e.target.innerText } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.url || ''}
                                </div>
                            )
                        },
                        { 
                            accessor: 'acceptedYear',
                            title: '채택연도',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    style={{ lineHeight: '1.5' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, acceptedYear: e.target.innerText } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.acceptedYear || ''}
                                </div>
                            )
                        },
                        { 
                            accessor: 'fusionService',
                            title: '융합서비스',
                            textAlign: 'center',
                            render: (row: LevelEntry) => (
                                <div
                                    style={{ lineHeight: '1.5', minWidth: '100px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, fusionService: Number(e.target.innerText) } : record
                                        );
                                        setRecordsData(updatedRecords);
                                    }}
                                >
                                    {row.fusionService || ''}
                                </div>
                            )
                        },
                        // { 
                        //     accessor: 'unique',
                        //     title: '과제고유번호',
                        //     textAlign: 'center',
                        //     render: (row: LevelEntry) => (
                        //         <div
                        //             style={{ lineHeight: '1.5' }}
                        //             contentEditable
                        //             suppressContentEditableWarning={true}
                        //             onBlur={(e) => {
                        //                 const updatedRecords = recordsData.map((record) =>
                        //                     record.entryId === row.entryId ? { ...record, unique: e.target.innerText } : record
                        //                 );
                        //                 setRecordsData(updatedRecords);
                        //             }}
                        //         >
                        //             {row.unique || ''}
                        //         </div>
                        //     )
                        // },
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
