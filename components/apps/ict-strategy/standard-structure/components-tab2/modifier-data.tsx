import { DataTable } from 'mantine-datatable';
import React, { useEffect, useState } from 'react';
import ClassificationSystem from './classification-system';
import { useApiPortals } from '@/services/icts';
import { UpdateEntryRequest } from '@/types/parameters';
import { CodeIdFusionResponse } from '@/types/icts/types';
import { z } from 'zod';
import { UpdateEntrySchema } from '@/types/apps/ict-strategy/standard-structure/components-tab2/modifier-data/schema';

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
    stdOrg: string | null;
    stdOrg1: string | null;
    stdOrg2: string | null;
    stdOrg3: string | null;
    stdNum: string;
    stdName: string;
    stdDesc: string;
    url: string | null;
    acceptedYear: string;
    fusionService: number | null;
    displayOrder: number;
}

type ModifierDataProp = {
    onBack: () => void;
};

const ModifierData = ({ onBack }: ModifierDataProp) => {
    const { deleteEntry,getEntry,
         updateEntry, getFusionCodeId } = useApiPortals();
    // const [page, setPage] = useState(1);
    // const PAGE_SIZES = [10, 20, 30, 50, 100];
    // const [pageSize] = useState(PAGE_SIZES[0]);
    const [search, setSearch] = useState('');
    const [rowData, setRowData] = useState<any>();
    const [recordsData, setRecordsData] = useState<any>();
    const [activeClassification, setActiveClassification] = useState<boolean>(false);
    const [levels, setLevels] = useState<any>([]);
    const [mainCodeList, setMainCodeList] = useState<CodeIdFusionResponse>([]);
    const [errors, setErrors] = useState<any>({});
    
    const validateForm = (schema, data, rowId) => {
        try {
            schema.parse(data);
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[rowId];
                return newErrors;
            });
            return true;
        } catch (err) {
            if (err instanceof z.ZodError) {
                const formattedErrors: Record<string, string> = err.errors.reduce((acc, e) => {
                    acc[e.path[0]] = e.message;
                    return acc;
                }, {});
                setErrors(prevErrors => ({ ...prevErrors, [rowId]: formattedErrors }));
            }
            return false;
        }
    };
    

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

        const currentRecord = recordsData.find((record: EntryData) => record.entryId === row.entryId);
        
        if (!currentRecord) return;

        let fusionServiceValue = currentRecord.fusionService;
        if (mainCodeList && mainCodeList.length > 0 && 
            typeof currentRecord.fusionService === 'string' && 
            isNaN(Number(currentRecord.fusionService))) {
            const selectedCode = mainCodeList.find(code => code.codeNameKR === currentRecord.fusionService);
            fusionServiceValue = selectedCode?.codeId || null;
        }

        const cleanValue = (value: string | null | undefined) => {
            if (!value || value.trim() === "" || value.trim() === "\n") return "";
            return value.trim();
        };
        
        const request: UpdateEntryRequest = {
            entryId: currentRecord.entryId,
            stdOrg1: cleanValue(currentRecord.stdOrg1),
            stdOrg2: cleanValue(currentRecord.stdOrg2),
            stdOrg3: cleanValue(currentRecord.stdOrg3),
            stdNum: cleanValue(currentRecord.stdNum),
            stdName: cleanValue(currentRecord.stdName),
            stdDesc: cleanValue(currentRecord.stdDesc),
            url: cleanValue(currentRecord.url),
            acceptedYear: cleanValue(currentRecord.acceptedYear),
            fusionService: fusionServiceValue,
        };

        const isValid = validateForm(UpdateEntrySchema, request, row.entryId);
        if (!isValid) return;
        const response = await updateEntry(request);
        handleSearch(search);
    };

    const handleBackCurrent = () => {
        setActiveClassification(false);
    };

    const handleDeleteEntry = async (row: EntryData) => {
        const response = await deleteEntry({
            entryId: row.entryId
        });
        console.log('response api delete entry', response)
        handleSearch(search);
    };

    const fetchFusionCodeList = async () => {
        const requestData = {
            upCodeId: 119,
        };
        
        try {
            const data = await getFusionCodeId(requestData);
            setMainCodeList(data);
        } catch (error) {
            console.error('Error fetching roadmaps:', error);
        }
    };

    useEffect(() => {
        fetchFusionCodeList();
    }, [recordsData]);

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
                                className="form-input max-w-52 rounded-md"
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
                                className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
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
                            noRecordsText="등록된 데이터가 없습니다."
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
                                                        {errors.entryId && <span className="mt-1 text-sm text-red-500">{errors.entryId}</span>}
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
                                            {errors.levelId && <span className="mt-1 text-sm text-red-500">{errors.levelId}</span>}
                                        </div>
                                    ),
                                },
                                {
                                    accessor: 'stdOrg',
                                    title: '표준화기구',
                                    textAlign: 'center',
                                    cellsClassName: 'bg-gray-100',
                                    render: (row: EntryData) => (
                                        <div className="w-full overflow-auto bg-gray-100">
                                            {row.stdOrg || ''}
                                            {errors.stdOrg && <span className="mt-1 text-sm text-red-500">{errors.stdOrg}</span>}
                                        </div>
                                    )
                                },
                                {
                                    accessor: 'stdOrg1',
                                    title: '표준화기구 구분1',
                                    textAlign: 'center',
                                    render: (row: EntryData) => {
                                        const rowError = errors[row.entryId]?.stdOrg1;
                                        return (
                                            <div className="w-full">
                                                <div
                                                    className={`overflow-auto border p-1 ${
                                                        rowError ? 'border-red-500' : 'border-none'
                                                    }`}
                                                    contentEditable
                                                    suppressContentEditableWarning={true}
                                                    onBlur={(e) => {
                                                        const updatedRecords = recordsData.map((record) =>
                                                            record.entryId === row.entryId
                                                                ? { ...record, stdOrg1: e.target.innerText || null }
                                                                : record
                                                        );
                                                        setRecordsData(updatedRecords);
                                                    }}
                                                >
                                                    {row.stdOrg1 || ''}
                                                </div>
                                                {rowError && <span className="mt-1 text-sm text-red-500">{rowError}</span>}
                                            </div>
                                        );
                                    }
                                },
                                {
                                    accessor: 'stdOrg2',
                                    title: '표준화기구 구분2',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.stdOrg2 ? 'border-red-500' : 'border-none'
                                            }`}
                                            contentEditable
                                            suppressContentEditableWarning={true}
                                            onBlur={(e) => {
                                                const updatedRecords = recordsData.map((record) => {
                                                    if (record.entryId === row.entryId) {
                                                        return { ...record, stdOrg2: e.target.innerText || null };
                                                    }
                                                    return record;
                                                });
                                                setRecordsData(updatedRecords);
                                            }}
                                        >
                                            {row.stdOrg2 || ''}
                                        </div>
                                        {errors[row.entryId]?.stdOrg2 && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.stdOrg2}</span>}
                                        </>
                                    )
                                },
                                {
                                    accessor: 'stdOrg3',
                                    title: '표준화기구 구분3',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                        className={`w-full overflow-auto border p-1 ${
                                            errors[row.entryId]?.stdOrg3 ? 'border-red-500' : 'border-none'
                                        }`}
                                            contentEditable
                                            suppressContentEditableWarning={true}
                                            onBlur={(e) => {
                                                const updatedRecords = recordsData.map((record) => {
                                                    if (record.entryId === row.entryId) {
                                                        return { ...record, stdOrg3: e.target.innerText || null };
                                                    }
                                                    return record;
                                                });
                                                setRecordsData(updatedRecords);
                                            }}
                                        >
                                            {row.stdOrg3 || ''}
                                        </div>
                                        {errors[row.entryId]?.stdOrg3 && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.stdOrg3}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'stdNum',
                                    title: '표준번호',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.stdNum ? 'border-red-500' : 'border-none'
                                            }`}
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
                                        {errors[row.entryId]?.stdNum && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.stdNum}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'stdName',
                                    title: '표준명',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div 
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.stdName ? 'border-red-500' : 'border-none'
                                            }`}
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
                                        {errors[row.entryId]?.stdName && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.stdName}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'stdDesc',
                                    title: '주요내용',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.stdDesc ? 'border-red-500' : 'border-none'
                                            }`}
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
                                        {errors[row.entryId]?.stdDesc && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.stdDesc}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'url',
                                    title: '표준URL',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.url ? 'border-red-500' : 'border-none'
                                            }`}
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
                                        {errors[row.entryId]?.url && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.url}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'acceptedYear',
                                    title: '채택연도',
                                    textAlign: 'center',
                                    render: (row: EntryData) => (
                                        <>
                                        <div
                                            className={`w-full overflow-auto border p-1 ${
                                                errors[row.entryId]?.acceptedYear ? 'border-red-500' : 'border-none'
                                            }`}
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
                                        {errors[row.entryId]?.acceptedYear && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.acceptedYear}</span>}
                                        </>
                                    )
                                },
                                { 
                                    accessor: 'fusionService',
                                    title: '융합서비스', 
                                    textAlign: 'center',
                                    render: (row: EntryData) => {
                                        return (
                                            <>
                                            <select
                                                className="form-select min-w-[200px]"
                                                value={mainCodeList && mainCodeList.length > 0 ? mainCodeList.find(code => code.codeId === row.fusionService)?.codeNameKR || row.fusionService || '' : ''}
                                                onChange={(e) => {
                                                    const selectedCode = mainCodeList.find(code => code.codeNameKR === e.target.value);
                                                    const updatedRecords = recordsData.map((record) =>
                                                        record.entryId === row.entryId ? { ...record, fusionService: selectedCode?.codeId || null } : record
                                                    );
                                                    setRecordsData(updatedRecords);
                                                }}
                                            >
                                                <option value="" hidden={true}>융합서비스 선택</option>
                                                {mainCodeList && mainCodeList.length > 0 ? (
                                                    mainCodeList.map((code) => (
                                                        <option key={code.codeNameKR} value={code.codeNameKR}>
                                                            {code.codeNameKR}
                                                        </option>
                                                    ))
                                                ) : (
                                                    <option value="" disabled>...</option>
                                                )}
                                            </select>
                                            {errors[row.entryId]?.fusionService && <span className="mt-1 text-sm text-red-500">{errors[row.entryId]?.fusionService}</span>}
                                            </>
                                        );
                                    }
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
