import { DataTable, DataTableColumn } from 'mantine-datatable';
import { useEffect, useState } from 'react';
import Select from 'react-select';
import { useApiPortals } from '@/services/icts';
import { ModelDropDownResponse, LevelDropDownResponse, LevelEntrysResponse, CodeIdFusionResponse } from '@/types/icts/types';
import { UpdateEntryRequest, UpdateLevelEntrysDisplayOrderRequest } from '@/types/parameters';
import { z } from 'zod';
import { UpdateEntrySchema, UpdateEntryType } from '@/types/apps/ict-strategy/standard-structure/components-tab2/classification-system/schema';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { Dialog } from '@headlessui/react';
import { Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { FormField } from '@/components/common/form/FormField';
import RegisterButton from '@/components/common/datatable/register-button';
import ModifierData_Register from './data-modifier-register';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import { CreateFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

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
};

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

type ClassificationSystemProp = {
    onBack: () => void;
    onBackSearch: () => void;
};

const ClassificationSystem = ({ onBack, onBackSearch }: ClassificationSystemProp) => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize] = useState(PAGE_SIZES[0]);
    const [editRow, setEditRow] = useState<number | null>(null);

    const [recordsData, setRecordsData] = useState<LevelEntrysResponse>([]);
    const [modelDropDown, setModelDropDown] = useState<ModelDropDownResponse>([]);
    const [levelDropDown, setLevelDropDown] = useState<LevelDropDownResponse>([]);

    const [modelvalue, setModelValue] = useState<number>(0);
    const [levelvalue, setLevelValue] = useState<number>(0);
    const { getModelDropDown, getLevelDropDown, getLevelEntrys, getFusionCodeId, updateEntry, deleteEntry, updateLevelEntrysDisplayOrder, createEntry } = useApiPortals();

    const [mainCodeList, setMainCodeList] = useState<CodeIdFusionResponse>([]);

    const [formData, setFormData] = useState<any>(defaultFormData);
    const [modal, setModal] = useState<boolean>(false);

    const [modelvalueForRegister, setModelvalueForRegister] = useState<number>(0);
    const [level1DropDown, setLevel1DropDown] = useState<LevelDropDownResponse>([]);
    const [level2DropDown, setLevel2DropDown] = useState<LevelDropDownResponse>([]);
    const [level3DropDown, setLevel3DropDown] = useState<LevelDropDownResponse>([]);
    const [level4DropDown, setLevel4DropDown] = useState<LevelDropDownResponse>([]);
    const [level5DropDown, setLevel5DropDown] = useState<LevelDropDownResponse>([]);
    const [level6DropDown, setLevel6DropDown] = useState<LevelDropDownResponse>([]);
    const [level7DropDown, setLevel7DropDown] = useState<LevelDropDownResponse>([]);

    const [level1Value, setLevel1Value] = useState<number>(0);
    const [level2Value, setLevel2Value] = useState<number>(0);
    const [level3Value, setLevel3Value] = useState<number>(0);
    const [level4Value, setLevel4Value] = useState<number>(0);
    const [level5Value, setLevel5Value] = useState<number>(0);
    const [level6Value, setLevel6Value] = useState<number>(0);
    const [level7Value, setLevel7Value] = useState<number>(0);
    const [rowData, setRowData] = useState<LevelEntry>()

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
            handleUpdateEntry(rowData)
        });

    const handleDeleteRow = async (row: LevelEntry) => {
        const response = await deleteEntry({
            entryId: row.entryId,
        });

        GetLevelEntrys(levelvalue);
    };

    const handleUpdateEntry = async (row: LevelEntry) => {
        const currentRecord = recordsData.find((record) => record.entryId === row.entryId);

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
        console.log('response api update entry', response);
        if (response) {
            reset();
            GetLevelEntrys(levelvalue);
        }
    };

    const swapRows = async (index1: number, index2: number) => {
        if (index2 < 0 || index2 >= recordsData.length) return;

        const updatedData = [...recordsData];

        // 서로의 displayOrder 값을 저장
        const order1 = updatedData[index1].displayOrder;
        const order2 = updatedData[index2].displayOrder;

        // 실제 배열에서 항목 위치 교환
        [updatedData[index1], updatedData[index2]] = [updatedData[index2], updatedData[index1]];

        // displayOrder 값 교환
        const request: UpdateLevelEntrysDisplayOrderRequest = [
            { entryId: updatedData[index1].entryId, displayOrder: order1 },
            { entryId: updatedData[index2].entryId, displayOrder: order2 },
        ];

        try {
            // API 호출
            await updateLevelEntrysDisplayOrder(request);

            // 화면 업데이트
            setRecordsData(updatedData);
        } catch (error) {
            console.error('Failed to update display order:', error);
            // API 호출이 실패하면 원래 순서로 되돌림
            [updatedData[index1], updatedData[index2]] = [updatedData[index2], updatedData[index1]];
            setRecordsData(updatedData);
        }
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

    // 레벨 변경 시 다음 레벨 데이터 조회
    const GetLevelDropDown = async (modelId: number, level: number, upLevelId: number | null) => {
        try {
            const response = await getLevelDropDown({
                modelId: modelId,
                lv: level,
                upLevelId: upLevelId,
            });

            switch (level) {
                case 1:
                    setLevel1DropDown(response);
                    // 상위 레벨이 변경되면 하위 레벨 초기화
                    setLevel2DropDown([]);
                    setLevel3DropDown([]);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    break;
                case 2:
                    setLevel2DropDown(response);
                    setLevel3DropDown([]);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    break;
                case 3:
                    setLevel3DropDown(response);
                    setLevel4DropDown([]);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    break;
                case 4:
                    setLevel4DropDown(response);
                    setLevel5DropDown([]);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    break;
                case 5:
                    setLevel5DropDown(response);
                    setLevel6DropDown([]);
                    setLevel7DropDown([]);
                    break;
                case 6:
                    setLevel6DropDown(response);
                    setLevel7DropDown([]);
                    break;
                case 7:
                    setLevel7DropDown(response);
                    break;
            }
        } catch (error) {
            console.error('Failed to get levels:', error);
        }
    };

    const GetLevelEntrys = async (levelvalue: number) => {
        try {
            const response = await getLevelEntrys({
                levelId: levelvalue,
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
            GetLevelDropDown(modelvalue, 1, null);
        }
    }, [modelvalue]);

    useEffect(() => {
        if (level1Value > 0) {
            GetLevelDropDown(modelvalue, 2, level1Value);
        }
    }, [level1Value]);

    useEffect(() => {
        if (level2Value > 0) {
            GetLevelDropDown(modelvalue, 3, level2Value);
        }
    }, [level2Value]);

    useEffect(() => {
        if (level3Value > 0) {
            GetLevelDropDown(modelvalue, 4, level3Value);
        }
    }, [level3Value]);

    useEffect(() => {
        if (level4Value > 0) {
            GetLevelDropDown(modelvalue, 5, level4Value);
        }
    }, [level4Value]);

    useEffect(() => {
        if (level5Value > 0) {
            GetLevelDropDown(modelvalue, 6, level5Value);
        }
    }, [level5Value]);

    useEffect(() => {
        if (level6Value > 0) {
            GetLevelDropDown(modelvalue, 7, level6Value);
        }
    }, [level6Value]);

    const dropdown_model = modelDropDown.map((item) => ({
        value: String(item.modelId),
        label: item.techDivName,
    }));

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
            accessor: 'levelId',
            title: '표준분류',
            textAlign: 'center',
            cellsClassName: 'bg-gray-100',
            cell: ({ row }: { row: LevelEntry }) => {
                return (
                <div className="bg-gray-100" style={{ lineHeight: '1.5', minWidth: '150px' }}>
                    {row.categoryName || '-'}
                </div>    
                )   
            }
        },
        {
            accessor: 'stdOrg',
            title: '표준화기구',
            textAlign: 'center',
            cellsClassName: 'bg-gray-100',
            render: (row: LevelEntry) => <div className="w-full overflow-auto bg-gray-100">{row.stdOrg || ''}</div>,
        },
        {
            accessor: 'stdOrg1',
            title: '표준화기구 구분1',
            textAlign: 'center',
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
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
            render: (row: LevelEntry) => {
                useEffect(() => {
                    setValue(`fusionService`, row.fusionService || '', { shouldValidate: true });
                }, [row.fusionService]);
                
                return (
                    <>
                        <div className="flex items-center justify-center border">
                            <select
                                className={`form-select min-w-[200px] ${
                                    errors.fusionService?.message && rowData?.entryId === row.entryId ? 'border-red-500' : 'border-none'
                                }`}
                                value={
                                    mainCodeList && mainCodeList.length > 0
                                        ? mainCodeList.find((code) => code.codeId === row.fusionService)?.codeNameKR || row.fusionService || ''
                                        : ''
                                }
                                onChange={(e) => {
                                    const selectedCode = mainCodeList.find((code) => code.codeNameKR === e.target.value);
                                    const updatedRecords = recordsData.map((record) =>
                                        record.entryId === row.entryId ? { ...record, fusionService: selectedCode?.codeId || null } : record
                                    );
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
                        </div>
                        {rowData?.entryId === row.entryId && errors.fusionService?.message && (
                            <span className="mt-1 text-sm text-red-500">{errors.fusionService?.message}</span>
                        )}
                    </>
                );
            },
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
                    {/* <button
                        type="button"
                        className="tta-btn tta-btn--sm tta-btn-primary text-nowrap"
                        onClick={() => {
                            handleUpdateEntry(row);
                        }}
                    >
                        수정
                    </button>
                    <button type="button" className="tta-btn tta-btn--sm tta-btn-delete mx-auto text-nowrap" onClick={() => handleDeleteRow(row)}>
                        삭제
                    </button> */}
                    <EditButton
                        className="tta-btn tta-btn--sm tta-btn-primary text-nowrap"
                        onClick={() => {
                            reset();
                            setValue("entryId", row.entryId, { shouldValidate: true });
                            setRowData(row);
                            reset(row);
                            onSubmit();
                        }}
                    />
                    <DeleteButton className="tta-btn tta-btn--sm tta-btn-delete mx-auto text-nowrap" onClick={() => handleDeleteRow(row)} />
                </div>
            ),
            textAlign: 'center',
        },
    ] as DataTableColumn<LevelEntry>[];

    return (
        <>
            <div className="pt-5">
                <h2 className="mb-4 text-lg font-semibold">데이터 수정</h2>
                <div className="relative z-40 mb-5 flex w-full items-center justify-between">
                    <div className="flex items-center gap-4">
                        <label htmlFor="" className="shrink-0">
                            분류체계
                        </label>
                        <div className="flex gap-2">
                            <Select
                                value={
                                    modelvalue
                                        ? {
                                              value: String(modelvalue),
                                              label: modelDropDown.find((item) => item.modelId === modelvalue)?.techDivName,
                                          }
                                        : { value: '', label: '분야값 선택' }
                                }
                                placeholder="분야값 선택"
                                options={dropdown_model}
                                isSearchable={false}
                                onChange={(e) => {
                                    if (e) {
                                        setLevel1Value(0);
                                        setLevel2Value(0);
                                        setLevel3Value(0);
                                        setLevel4Value(0);
                                        setLevel5Value(0);
                                        setModelValue(Number(e.value));
                                        setLevelValue(Number(e.value));
                                    }
                                }}
                                styles={{
                                    control: (base) => ({
                                        ...base,
                                        minWidth: '100px',
                                        textAlign: 'center',
                                    }),
                                }}
                            />

                            {level1DropDown.length > 0 && (
                                <Select
                                    value={
                                        level1Value
                                            ? {
                                                  value: String(level1Value),
                                                  label: level1DropDown.find((item) => item.levelId === level1Value)?.name,
                                              }
                                            : { value: '', label: '1차 분류값 선택' }
                                    }
                                    placeholder="1차 분류값 선택"
                                    options={level1DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel1Value(0);
                                            setLevel2Value(0);
                                            setLevel3Value(0);
                                            setLevel4Value(0);
                                            setLevel5Value(0);
                                            setLevel1Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level2DropDown.length > 0 && (
                                <Select
                                    value={
                                        level2Value
                                            ? {
                                                  value: String(level2Value),
                                                  label: level2DropDown.find((item) => item.levelId === level2Value)?.name,
                                              }
                                            : { value: '', label: '2차 분류값 선택' }
                                    }
                                    placeholder="2차 분류값 선택"
                                    options={level2DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel2Value(0);
                                            setLevel3Value(0);
                                            setLevel4Value(0);
                                            setLevel5Value(0);
                                            setLevel2Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level3DropDown.length > 0 && (
                                <Select
                                    value={
                                        level3Value
                                            ? {
                                                  value: String(level3Value),
                                                  label: level3DropDown.find((item) => item.levelId === level3Value)?.name,
                                              }
                                            : { value: '', label: '3차 분류값 선택' }
                                    }
                                    placeholder="3차 분류값 선택"
                                    options={level3DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel3Value(0);
                                            setLevel4Value(0);
                                            setLevel5Value(0);
                                            setLevel3Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level4DropDown.length > 0 && (
                                <Select
                                    value={
                                        level4Value
                                            ? {
                                                  value: String(level4Value),
                                                  label: level4DropDown.find((item) => item.levelId === level4Value)?.name,
                                              }
                                            : { value: '', label: '4차 분류값 선택' }
                                    }
                                    placeholder="4차 분류값 선택"
                                    options={level4DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel4Value(0);
                                            setLevel5Value(0);
                                            setLevel4Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level5DropDown.length > 0 && (
                                <Select
                                    value={
                                        level5Value
                                            ? {
                                                  value: String(level5Value),
                                                  label: level5DropDown.find((item) => item.levelId === level5Value)?.name,
                                              }
                                            : { value: '', label: '5차 분류값 선택' }
                                    }
                                    placeholder="5차 분류값 선택"
                                    options={level5DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel5Value(0);
                                            setLevel5Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level6DropDown.length > 0 && (
                                <Select
                                    value={
                                        level6Value
                                            ? {
                                                  value: String(level6Value),
                                                  label: level6DropDown.find((item) => item.levelId === level6Value)?.name,
                                              }
                                            : { value: '', label: '6차 분류값 선택' }
                                    }
                                    placeholder="6차 분류값 선택"
                                    options={level6DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel6Value(0);
                                            setLevel6Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}

                            {level7DropDown.length > 0 && (
                                <Select
                                    value={
                                        level7Value
                                            ? {
                                                  value: String(level7Value),
                                                  label: level7DropDown.find((item) => item.levelId === level7Value)?.name,
                                              }
                                            : { value: '', label: '7차 분류값 선택' }
                                    }
                                    placeholder="7차 분류값 선택"
                                    options={level7DropDown.map((item) => ({
                                        value: String(item.levelId),
                                        label: item.name,
                                    }))}
                                    isSearchable={false}
                                    onChange={(e) => {
                                        if (e) {
                                            setLevel7Value(0);
                                            setLevel7Value(Number(e.value));
                                            setLevelValue(Number(e.value));
                                        }
                                    }}
                                    styles={{
                                        control: (base) => ({
                                            ...base,
                                            minWidth: '100px',
                                            textAlign: 'center',
                                        }),
                                    }}
                                />
                            )}
                        </div>
                        {/* <button type="button" className="tta-btn tta-btn--md tta-btn-primary" onClick={() => GetLevelEntrys(levelvalue)}>
                            검색
                        </button> */}
                        <CreateFormButton type="button" text="검색" onClick={() => GetLevelEntrys(levelvalue)} />
                    </div>
                    <div className="flex gap-2">
                        {/* <button type="button" onClick={onBackSearch} className="tta-btn tta-btn--md tta-btn-secondary">
                            표준번호로 검색
                        </button>
                        <button type="button" className="tta-btn tta-btn--md tta-btn-primary">
                            분류체계 선택
                        </button> */}
                        <SecondaryFormButton type="button" text="표준번호로 검색" onClick={onBackSearch} />
                        <CreateFormButton type="button" text="분류체계 선택" />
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
                    {/* <button className="tta-btn tta-btn--md tta-btn-primary" onClick={onBack}>
                        확인
                    </button> */}
                    <CreateFormButton type="button" text="확인" onClick={onBack} />
                </div>

                <ModifierData_Register fetchData={() => GetLevelEntrys(levelvalue)} setModal={setModal} modal={modal} />
            </div>
        </>
    );
};

export default ClassificationSystem;
