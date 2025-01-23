import { DataTable } from 'mantine-datatable';
import React, { useEffect, useState } from 'react';
import ClassificationSystem from './classification-system';
import { useApiPortals } from '@/services/icts';
import { UpdateEntryRequest } from '@/types/parameters';

interface LevelInfo {
    levelId: number;
    lv: number;
    name: string;
    flag: string;
}

interface EntryData {
    entryId: number;
    levelId: number;
    levelInfos: LevelInfo[];
    stdOrg: string;
    stdOrg1: string;
    stdOrg2: string;
    stdOrg3: string | null;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string;
    acceptedYear: string;
    fusionService: string | null;
    displayOrder: number;
}

type EntryDataArray = EntryData[];

type ModifierDataProp = {
    onBack: () => void;
};

const ModifierData = ({ onBack }: ModifierDataProp) => {
    const { deleteEntry, updateDatas, getUpdateDataLevels, 
        createEntry, getEntry, updateEntry } = useApiPortals();
    // const [page, setPage] = useState(1);
    // const PAGE_SIZES = [10, 20, 30, 50, 100];
    // const [pageSize] = useState(PAGE_SIZES[0]);
    const [search, setSearch] = useState('');
    const [rowData, setRowData] = useState<any>();
    const [recordsData, setRecordsData] = useState<any>();
    const [activeClassification, setActiveClassification] = useState<boolean>(false);
    const [levels, setLevels] = useState<any>([]);
    // useEffect(() => {
    //     setPage(1);
    // }, [pageSize, search]);

    const handleSearch = async (key: string) => {
        if (key.trim() === '') {
            // If search key is empty, clear the records
            setRecordsData([]);
        } else {
            // Otherwise, filter the data based on the search key
            const response = await getEntry({
                keyword: key
            });
            console.log('response api get entry', response)

            setRecordsData(response);
        }
        setSearch(key); // Update the search state
    };

    const handleUpdateEntry = async (row: EntryData) => {

        const request: UpdateEntryRequest = {
            entryId: row.entryId,
            stdOrg1: row.stdOrg && row.stdOrg.split(' ')[0] ? row.stdOrg.split(' ')[0] : '',
            stdOrg2: row.stdOrg && row.stdOrg.split(' ').length > 1 ? row.stdOrg.split(' ')[1] : '',
            stdOrg3: row.stdOrg && row.stdOrg.split(' ').length > 2 ? row.stdOrg.split(' ')[2] : '',
            stdNum: row.stdNum,
            stdName: row.stdName,
            stdDesc: row.stdDesc,
            url: row.url ? row.url : null,
            acceptedYear: row.acceptedYear,
            fusionService: row.fusionService ? Number(row.fusionService) : 1,
        };

        const response = await updateEntry(request);

        console.log('response api update entry', response)

        handleSearch(search);
    };

    const handleBackCurrent = () => {
        setActiveClassification(false);
    };


    // const handleGetLevel = async () => {
    //     try {
    //         const response = await getLevel({
    //             upCodeId: 112,
    //         });

    //         if (response) {
    //             setLevels(response);
    //         }
    //     } catch (error) {
    //         console.error('Failed to get levels:', error);
    //     }
    // };

    const handleDeleteEntry = async (row: EntryData) => {
        const response = await deleteEntry({
            entryId: row.entryId
        });
        console.log('response api delete entry', response)
        handleSearch(search);
    };

    const handleGetUpdateDatas = async () => {
        const response = await updateDatas({
            stdNum: "TTA"
        });
        console.log('response api get update datas', response)
    };

    const handleUpdateDataLevels = async () => {
        const response = await getUpdateDataLevels({
            levelId: 2,
            categoryId: 2
        });
        console.log('response api get update data levels', response)
    };

    const handleCreateEntry = async () => {
        const response = await createEntry({
            modelId: 1,
            levelId1: 1,
            levelId2: 1,
            levelId3: 1,
            levelId4: 1,
            levelId5: 1,
            categoryId: 1,
            stdOrg: "표준화 기구명",
            stdOrg1: "표준화 기구명",
            stdOrg2: "표준화 기구명",
            stdOrg3: "표준화 기구명",
            stdNum: "STD123",
            stdName: "표준명 예시",
            stdDesc: "표준의 주요 내용입니다.",
            url: "http://example.com",
            acceptedYear: "2024",
            fusionService: 1,
            displayOrder: 10
        });
        console.log('response api create entry', response)
    };

    return (
        <>
            {!activeClassification && (
                <div className="pt-5">
                    <h2 className="mb-4 text-lg font-semibold">데이터 수정</h2>
                    <div className="mb-5 flex w-full items-center justify-between">
                        <div className="flex items-center gap-2">
                            <label htmlFor="" className="shrink-0">
                                표준번호
                            </label>
                            <input
                                type="text"
                                className="form-input max-w-52 ltr:rounded-r-none rtl:rounded-l-none"
                                placeholder="검색어 입력"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)} 
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleSearch(search);
                                    }
                                }}
                            />

                            <button 
                                type="button" 
                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none"
                                onClick={() => { handleSearch(search); }}
                            >
                                검색
                            </button>
                        </div>
                        <div className="flex gap-2">
                            <button type="button" className="btn btn-primary">
                                표준번호로 검색
                            </button>
                            {/* <button type="button" className="btn btn-dark" onClick={() => { setActiveClassification(true); handleGetLevel() }}> */}
                            <button type="button" className="btn btn-dark" onClick={() => { setSearch(''); setRecordsData([]); setActiveClassification(true) }}>
                                분류체계 선택
                            </button>
                        </div>
                    </div>
                    <div className="datatables">
                        <DataTable<EntryData>
                            className="table-hover whitespace-nowrap"
                            withTableBorder
                            records={recordsData}
                            columns={[
                                {
                                    accessor: 'entryId',
                                    title: '분류체계',
                                    textAlign: 'center',
                                    cellsClassName: 'bg-gray-100',
                                    render: (row: EntryData) => (
                                        <div className="bg-gray-100" style={{ lineHeight: '1.5', minWidth: '200px' }}>
                                            {row.levelInfos && row.levelInfos.length > 0 && (
                                                <div className="mt-2">
                                                    {row.levelInfos
                                                        .filter(item => item.flag === 'N')
                                                        .map((item, index) => (
                                                            <div key={index} className="mb-1">
                                                                {index === row.levelInfos.filter(item => item.flag === 'N').length - 1 ? item.name : `${item.name} >`}
                                                            </div>
                                                        ))}
                                                </div>
                                            )}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'levelId',
                                    title: '표준분류',
                                    textAlign: 'center',
                                    cellsClassName: 'bg-gray-100',
                                    render: (row: EntryData) => (
                                        <div className="bg-gray-100" style={{ lineHeight: '1.5', minWidth: '150px' }}>
                                            {row.levelInfos && row.levelInfos.length > 0 && (
                                                <div className="mt-2">
                                                    {row.levelInfos
                                                        .filter(item => item.flag === 'Y')
                                                        .map((item, index) => (
                                                            <div key={index} className="mb-1">
                                                                {index === row.levelInfos.filter(item => item.flag === 'Y').length - 1 ? item.name : `${item.name} >`}
                                                            </div>
                                                        ))}
                                                </div>
                                            )}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'stdOrg',
                                    title: '표준화기구',
                                    textAlign: 'center',
                                    render: (row: EntryData) => {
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
                                    render: (row: EntryData) => (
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
                                    render: (row: EntryData) => (
                                        <div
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
                                    render: (row: EntryData) => (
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
                                    render: (row: EntryData) => (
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
                                    render: (row: EntryData) => (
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
                                    render: (row: EntryData) => (
                                        <div
                                            style={{ lineHeight: '1.5' }}
                                            contentEditable
                                            suppressContentEditableWarning={true}
                                            onBlur={(e) => {
                                                const updatedRecords = recordsData.map((record) =>
                                                    record.entryId === row.entryId ? { ...record, fusionService: e.target.innerText } : record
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
                                //     render: (row: EntryData) => (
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
                                    accessor: 'actions',
                                    title: '관리',
                                    render: (row: EntryData) => (
                                        <div className="flex gap-1 text-nowrap">
                                            <button type="button" className="btn btn-success mx-auto" onClick={() => { handleUpdateEntry(row) }}>
                                                저장
                                            </button>
                                            <button type="button" className="btn btn-danger mx-auto" onClick={() => { handleDeleteEntry(row) }}>
                                                삭제
                                            </button>
                                        </div>
                                    ),
                                    textAlign: 'center',
                                },
                            ]}
                            minHeight={250}
                        />
                    </div>
                    <div className="mt-5 flex justify-center">
                        <button className="btn btn-primary" onClick={onBack}>
                            확인
                        </button>
                    </div>
                </div>
            )}
            {activeClassification && <ClassificationSystem onBack={onBack} onBackSearch={handleBackCurrent} />}
        </>
    );
};

export default ModifierData;
