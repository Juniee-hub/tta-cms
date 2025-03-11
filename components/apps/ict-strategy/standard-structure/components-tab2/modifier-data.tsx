'use client';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import React, { Fragment, useEffect, useState } from 'react';
import ClassificationSystem from './classification-system';
import { useApiPortals } from '@/services/icts';
import { UpdateEntryRequest } from '@/types/parameters';
import { CodeIdFusionResponse, LevelDropDownResponse, ModelDropDownResponse } from '@/types/icts/types';
import { z } from 'zod';
import { UpdateEntrySchema, UpdateEntryType } from '@/types/apps/ict-strategy/standard-structure/components-tab2/modifier-data/schema';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { Dialog } from '@headlessui/react';
import { Transition } from '@headlessui/react';
import { FormField } from '@/components/common/form/FormField';
import ModifierData_Register from './data-modifier-register';
import { EditButton, DeleteButton } from '@/components/common/datatable/button';
import CheckModal from '@/components/common/modal/check-modal';
import { SearchFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

const defaultFormData = {
    levelId: 0,
    levelId1: 0,
    levelId2: 0,
    levelId3: 0,
    levelId4: 0,
    levelId5: 0,
    levelId6: 0,
    levelId7: 0,
    stdOrg1: '',
    stdOrg2: '',
    stdOrg3: '',
    stdNum: '',
    stdName: '',
    stdDesc: '',
    url: '',
    acceptedYear: '',
    fusionService: 0,
};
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
    const { deleteEntry, getEntry, updateEntry, getFusionCodeId } = useApiPortals();

    // const [page, setPage] = useState(1);
    // const PAGE_SIZES = [10, 20, 30, 50, 100];
    // const [pageSize] = useState(PAGE_SIZES[0]);
    const [search, setSearch] = useState('');

    const [recordsData, setRecordsData] = useState<any>();
    const [activeClassification, setActiveClassification] = useState<boolean>(false);

    const [mainCodeList, setMainCodeList] = useState<CodeIdFusionResponse>([]);

    const [modal, setModal] = useState<boolean>(false);

    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);

    const [rowData, setRowData] = useState<EntryData>();

        const {
            handleSubmit,
            formState: { errors },
            setValue,
            getValues,
            reset,
        } = useForm<UpdateEntryType>({
            resolver: zodResolver((UpdateEntrySchema as any)),
            defaultValues: {
                ...defaultFormData,
            },
            mode: 'onSubmit',
            reValidateMode: 'onSubmit',
        });
        console.log(errors)
        console.log(getValues())
        const onSubmit = handleSubmit(async (data) => {
            setIsUpdateModalOpen(true);
        });

    const handleSearch = async (key: string) => {
        if (key.trim() === '') {
            // If search key is empty, clear the records
            setRecordsData([]);
        } else {
            // Otherwise, filter the data based on the search key
            const response = await getEntry({
                keyword: key,
            });
            console.log('response api get entry', response);

            setRecordsData(response);
        }
        setSearch(key); // Update the search state
    };

    const handleUpdateModalOpen = (row: EntryData) => {
        setRowData(row);
        setIsUpdateModalOpen(true);
    };

    const handleDeleteModalOpen = (row: EntryData) => {
        setRowData(row);
        setIsDeleteModalOpen(true);
    };

    const handleUpdateEntry = async (row: EntryData) => {
        setIsUpdateModalOpen(false);
        const currentRecord = recordsData.find((record: EntryData) => record.entryId === row.entryId);

        if (!currentRecord) return;

        let fusionServiceValue = currentRecord.fusionService;
        if (mainCodeList && mainCodeList.length > 0 && typeof currentRecord.fusionService === 'string' && isNaN(Number(currentRecord.fusionService))) {
            const selectedCode = mainCodeList.find((code) => code.codeNameKR === currentRecord.fusionService);
            fusionServiceValue = selectedCode?.codeId || null;
        }

        const cleanValue = (value: string | null | undefined) => {
            if (!value || value.trim() === '' || value.trim() === '\n') return '';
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

        const response = await updateEntry(request);
        handleSearch(search);
        setRowData(undefined);
    };

    const handleBackCurrent = () => {
        setActiveClassification(false);
    };

    const handleDeleteEntry = async (row: EntryData) => {
        setIsDeleteModalOpen(false);
        const response = await deleteEntry({
            entryId: row.entryId,
        });
        console.log('response api delete entry', response);
        handleSearch(search);
        setRowData(undefined);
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

    const columns = [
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
                                .filter((item) => item.flag === 'N')
                                .map((item, index) => (
                                    <div key={index} className="mb-1">
                                        {index === row.levelInfos.filter((item) => item.flag === 'N').length - 1 ? item.name : `${item.name} >`}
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
                                .filter((item) => item.flag === 'Y')
                                .map((item, index) => (
                                    <div key={index} className="mb-1">
                                        {index === row.levelInfos.filter((item) => item.flag === 'Y').length - 1 ? item.name : `${item.name} >`}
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
            cellsClassName: 'bg-gray-100',
            render: (row: EntryData) => (
                <div className="w-full overflow-auto bg-gray-100">
                    {row.stdOrg || ''}
                </div>
            ),
        },
        {
                    accessor: 'stdOrg1',
                    title: '표준화기구 구분1',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdOrg1`, row.stdOrg1 || '', { shouldValidate: true });
                        }, [row.stdOrg1]);
                        return(
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdOrg1?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdOrg1: e.target.innerText.trim() || null } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdOrg1`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdOrg1 || ''}
                                </div>
                                    
                                {rowData?.entryId === row.entryId && errors.stdOrg1?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdOrg1?.message}</span>
                                )}
                            </>
                        )}
                },
        {
                    accessor: 'stdOrg2',
                    title: '표준화기구 구분2',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdOrg2`, row.stdOrg2 || '', { shouldValidate: true });
                        }, [row.stdOrg2]);
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdOrg2?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdOrg2: e.target.innerText.trim() || null } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdOrg2`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdOrg2 || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.stdOrg2?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdOrg2?.message}</span>
                                )}
                            </>
                        );
                    },
                },
                {
                    accessor: 'stdOrg3',
                    title: '표준화기구 구분3',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdOrg3`, row.stdOrg3 || '', { shouldValidate: true });
                        }, [row.stdOrg3]);
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdOrg3?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdOrg3: e.target.innerText.trim() || null } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdOrg3`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdOrg3 || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.stdOrg3?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdOrg3?.message}</span>
                                )}
                            </>
                        );
                    },
                },
        {
                    accessor: 'stdNum',
                    title: '표준번호',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdNum`, row.stdNum || '', { shouldValidate: true });
                        }, [row.stdNum]);
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdNum?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdNum: e.target.innerText.trim() } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdNum`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdNum || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.stdNum?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdNum?.message}</span>
                                )}
                            </>
                        );
                    },
                },
        {
                    accessor: 'stdName',
                    title: '표준명',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdName`, row.stdName || '', { shouldValidate: true });
                        }, [row.stdName]);
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdName?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    style={{ lineHeight: '1.5', minWidth: '150px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdName: e.target.innerText.trim() } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdName`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdName || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.stdName?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdName?.message}</span>
                                )}
                            </>
                        );
                    },
                },
        {
                    accessor: 'stdDesc',
                    title: '주요내용',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`stdDesc`, row.stdDesc || '', { shouldValidate: true });
                        }, [row.stdDesc]);
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.stdDesc?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    style={{ lineHeight: '1.5', minWidth: '200px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, stdDesc: e.target.innerText.trim() } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`stdDesc`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.stdDesc || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.stdDesc?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.stdDesc?.message}</span>
                                )}
                            </>
                        );
                    },
                },
                {
                    accessor: 'url',
                    title: '표준URL',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`url`, row.url || '', { shouldValidate: true });
                        }, [row.url]);
                        
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.url?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    style={{ lineHeight: '1.5', minWidth: '200px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, url: e.target.innerText.trim() } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`url`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.url || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.url?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.url?.message}</span>
                                )}
                            </>
                        );
                    },
                },
        {
                    accessor: 'acceptedYear',
                    title: '채택연도',
                    textAlign: 'center',
                    render: (row: EntryData) => {
                        useEffect(() => {
                            setValue(`acceptedYear`, row.acceptedYear || '', { shouldValidate: true });
                        }, [row.acceptedYear]);
                        
                        return (
                            <>
                                <div
                                    className={`w-full overflow-auto border p-1 ${
                                        errors.acceptedYear?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                    }`}
                                    style={{ lineHeight: '1.5', minWidth: '200px' }}
                                    contentEditable
                                    suppressContentEditableWarning={true}
                                    onBlur={(e) => {
                                        const updatedRecords = recordsData.map((record) =>
                                            record.entryId === row.entryId ? { ...record, acceptedYear: e.target.innerText.trim() } : record
                                        );
                                        
                                        reset();
                                        setRecordsData(updatedRecords);
                                        setValue(`acceptedYear`, e.target.innerText.trim(), { shouldValidate: true });
                                        reset(row);
                                        setRowData(row)
                                    }}
                                >
                                    {row.acceptedYear || ''}
                                </div>
                                
                                {rowData?.entryId === row.entryId && errors.acceptedYear?.message && (
                                    <span className="mt-1 text-sm text-red-500">{errors.acceptedYear?.message}</span>
                                )}
                            </>
                        );
                    },
                },
        {
            accessor: 'fusionService',
            title: '융합서비스',
            textAlign: 'center',
            render: (row: EntryData) => {
                useEffect(() => {
                    setValue(`fusionService`, row.fusionService || '', { shouldValidate: true });
                }, [row.fusionService]);
                return (
                    <>
                        <select
                            className="form-select min-w-[200px]"
                            value={mainCodeList && mainCodeList.length > 0 ? mainCodeList.find((code) => code.codeId === row.fusionService)?.codeNameKR || row.fusionService || '' : ''}
                            onChange={(e) => {
                                const selectedCode = mainCodeList.find((code) => code.codeNameKR === e.target.value);
                                const updatedRecords = recordsData.map((record) => (record.entryId === row.entryId ? { ...record, fusionService: selectedCode?.codeId || null } : record));
                                reset();
                                setRecordsData(updatedRecords);
                                setValue(`fusionService`, selectedCode?.codeId, { shouldValidate: true });
                                reset(row);
                                setRowData(row)
                            }}
                        >
                            <option value="" hidden={true}>
                                융합서비스 선택
                            </option>
                            {mainCodeList && mainCodeList.length > 0 ? (
                                mainCodeList.map((code) => (
                                    <option key={code.codeNameKR} value={code.codeNameKR}>
                                        {code.codeNameKR}
                                    </option>
                                ))
                            ) : (
                                <option value="" disabled>
                                    ...
                                </option>
                            )}
                        </select>
                        {errors.fusionService?.message && <span className="mt-1 text-sm text-red-500">{errors.fusionService?.message}</span>}
                    </>
                );
            },
        },
        {
            accessor: 'actions',
            title: '관리',
            render: (row: EntryData) => (
                <div className="flex gap-2 text-nowrap">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            handleDeleteModalOpen(row);
                        }}
                    />
                    <EditButton
                        text="수정"
                        onClick={() => {
                            setRowData(row)
                            setValue("entryId", row.entryId, { shouldValidate: true });
                            onSubmit()
                        }}
                    />
                </div>
            ),
            textAlign: 'center',
        },
    ] as DataTableColumn<EntryData>[];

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

                            {/* <button 
                                type="button" 
                                className="tta-btn tta-btn--md tta-btn-primary"
                                onClick={() => {
                                    handleSearch(search);
                                }}
                            >
                                검색
                            </button> */}
                            <SearchFormButton
                                type="button"
                                text="검색"
                                onClick={() => {
                                    handleSearch(search);
                                }}
                            />
                        </div>
                        <div className="flex gap-2">
                            {/* <button type="button" className="tta-btn tta-btn--md tta-btn-primary">
                                표준번호로 검색
                            </button> */}
                            <SearchFormButton type="button" text="표준번호로 검색" />
                            {/* <button type="button" className="btn btn-dark" onClick={() => { setActiveClassification(true); handleGetLevel() }}> */}
                            {/* <button
                                type="button"
                                className="tta-btn tta-btn--md tta-btn-secondary"
                                onClick={() => {
                                    setSearch('');
                                    setRecordsData([]);
                                    setActiveClassification(true);
                                }}
                            >
                                분류체계 선택
                            </button> */}
                            <SecondaryFormButton
                                type="button"
                                text="분류체계 선택"
                                onClick={() => {
                                    setSearch('');
                                    setRecordsData([]);
                                    setActiveClassification(true);
                                }}
                            />
                        </div>
                    </div>
                    <div>
                        <RegisterButton
                            onClick={() => {
                                setModal(true);
                            }}
                        />
                    </div>

                    <DataTableWrapper columns={columns} data={recordsData} paginationBool={false} />

                    <div className="mt-5 flex justify-center">
                        <button className="btn btn-primary" onClick={onBack}>
                            확인
                        </button>
                    </div>
                </div>
            )}
            {activeClassification && <ClassificationSystem onBack={onBack} onBackSearch={handleBackCurrent} />}

            {modal && <ModifierData_Register fetchData={() => handleSearch(search)} setModal={setModal} modal={modal} />}

            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={() => handleUpdateEntry(rowData)} type="update" />

            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={() => handleDeleteEntry(rowData)} type="delete" />
        </>
    );
};

export default ModifierData;
