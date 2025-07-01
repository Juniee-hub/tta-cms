import ColorPicker from '@/components/colorPicker';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { CreateModelDataSchema, CmsUpdateModelColorSchema, CreateModelDataType } from '@/types/apps/ict-strategy/standard-structure/components-tab2-schema';
import { CodeIdResponse, DataModelsResponse, GetViewModelsResponse, IctPlanDetailResponse, IctPlanVersionsResponse, KeywordLinkItem } from '@/types/icts/types';
import { CreateModelRequest, DeleteKeywordLinkRequest, DeleteModelRequest, RequestCodeId, UpdateActiveFlagRequest, UpdateColorRequest } from '@/types/parameters';
import { Button } from '@headlessui/react';
import { Box } from '@mantine/core';
import { MantineReactTable, MRT_ColumnDef, MRT_Row } from 'mantine-react-table';
import Papa from 'papaparse';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import DetailedDialog from '../children-tab2/detailed-dialog';
import RoadmapDialog from '../children-tab2/roadmap-dialog';
import TableAIUpdate from '../children-tab2/table-AI-update';
import LoadingDialog from '@/components/common/form/Loading';
import ChangeFile from './components-tab2/change-file';
import HierarchyLevels from './components-tab2/classify-setting';
import ModifierData from './components-tab2/modifier-data';
import { ManageData, useDateTable } from './makeDataTab2';
import ErrorMessage from '@/components/common/form/ErrorMessage';
import { CreateFormButton, DeleteFormButton, ListFormButton, UpdateFormButton } from '@/components/common/button/form';
import CheckModal from '@/components/common/modal/check-modal';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';

interface ManageDataWithId extends ManageData {
    id: string;
}

export const generateUUID = () => {
    // Fallback UUID generator
    return '550e8400-e29b-41d4-a716-446655440000'.replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};

// export const Dropdown_Field = [
//     { accessor: '분야', value: '' },
//     { accessor: '인공지능', value: 113 },
//     { accessor: '데이터', value: 114 },
//     { accessor: '이동통신', value: 115 },
//     { accessor: '차세대보안', value: 116 },
//     { accessor: '디지털콘텐츠', value: 117 },
//     { accessor: '양자정보통신', value: 118 },
// ]

export const Dropdown_Type = [
    // { accessor: '선택', value: 'all' },
    { accessor: '전체', value: 'all' },
    { accessor: '로드맵', value: 162 },
    { accessor: '전략맵', value: 163 },
];

const Dropdown_Searchtype = [
    { accessor: '선택', value: '' },
    { accessor: '표준화 대상 기술명', value: 'target_tech_name' },
    { accessor: '중점 표준화 항목명', value: 'focused_std_item_name' },
];

export let Dropdown_Field: any[] = [{ accessor: '분야', value: '' }];

const defaultFormData: any = {
    bannerId: 0,
    siteCodeId: 4,
    siteCodeIdName: '',
    title: '',
    url: '',
    activeFlag: 'Y',
    displayOrder: 1,
    imageInfoList: [],
    deleteFileIds: [],
};

const ComponentsTab2 = () => {
    const {
        getKeywordLinks,
        deleteKeywordLink,
        getIctPlanVersions,
        getIctPlanDetails,
        getViewModels,
        getKeywordLink,
        updateViewModel,
        updateIconImg,
        updateColor,
        updateActiveFlag,
        getModels,
        DownloadCSVFile,
        updateDisplayOrder,
        createModel,
        getLevelDropDown,
        getTechDivCode,
        DeleteModels,
    } = useApiPortals();

    useEffect(() => {
        const reqDTO: RequestCodeId = {
            upCodeId: 112,
        };

        getTechDivCode(reqDTO).then((response) => {
            Dropdown_Field.push(
                ...response.map((item) => ({
                    accessor: item.codeKrName,
                    value: item.codeId,
                }))
            );
            setTechDivCode(response);
        });
    }, []);

    const [keywordsData, setKeywordsData] = useState<KeywordLinkItem[]>([]);
    const [keywordData, setKeywordData] = useState<KeywordLinkItem | null>(null);
    const [ictPlanMastersData, setIctPlanMastersdData] = useState<IctPlanVersionsResponse>();
    const [ictPlanDetailsData, setIctPlanDetailsdData] = useState<IctPlanDetailResponse>();
    const [levels, setLevels] = useState<any>([]);

    const [showRoadMap, setShowRoadMap] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 10;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const totalItems = keywordsData?.length || 0;
    const [totalPages, setTotalPages] = useState(0);
    const currentItems = keywordsData?.slice(indexOfFirstItem, indexOfLastItem) || [];
    const [totalRecords, setTotalRecords] = useState(0);

    const { data: initialData, loading } = useDateTable(10);
    const [modelId, setModelId] = useState<number>(0);
    const [existFileName, setExistFileName] = useState<string>('');

    const [viewModels, setViewModels] = useState<GetViewModelsResponse>([]);

    const [data, setData] = useState<ManageDataWithId[]>([]);
    const [changeFile, setChangeFile] = useState<boolean>(false);
    const [modifierData, setModifierData] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState(false);
    const [openCalssify, setOpenCalssify] = useState(false);
    const [showTaleAI, setShowTaleAI] = useState(false);
    const [selectedRow, setSelectedRow] = useState<KeywordLinkItem | null>(null);
    const [showDetailed, setShowDetailed] = useState(false);
    const [standardItems, setStandardItems] = useState<any>([{ id: 1, title: '예시 중점 항목 1', pageStart: '21', pageEnd: '31' }]);
    const [selectedType, setSelectedType] = useState('');
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [iconfile, setIconFile] = useState<File | null>(null);
    const [csvfile, setCsvFile] = useState<File | null>(null);
    const [newRowIds, setNewRowIds] = useState<string[]>([]);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
    const [selectAll, setSelectAll] = useState(false);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });

    const [fieldtype, setFieldType] = useState<any>(Dropdown_Field[0].value);
    const [typetype, setTypeType] = useState<any>(Dropdown_Type[0].value);
    const [searchtype, setSearchType] = useState<any>(Dropdown_Searchtype[0].value);
    const [search, setSearch] = useState('');
    const [techdivId, setTechDivId] = useState<number>(0);
    const [techDivCode, setTechDivCode] = useState<CodeIdResponse>([]);
    const [techDivName, setTechDivName] = useState<string>('');
    //const [errors, setErrors] = useState<Record<string, string>>({});
    const [errorColor, setErrorColor] = useState<Record<string, string>>({});
    // rowNum을 추적하기 위한 state 추가
    const [lastRowNum, setLastRowNum] = useState(0);
    const [rowData, setRowData] = useState<any>();

    const [isKeywordLinkDeleteModalOpen, setIsKeywordLinkDeleteModalOpen] = useState(false);
    const [isDataVisualizationModalOpen, setIsDataVisualizationModalOpen] = useState(false);
    const [isRowDeleteModalOpen, setIsRowDeleteModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isRow, setIsRow] = useState('');

    // 컴포넌트 마운트 시 현재 데이터의 최대 rowNum을 설정
    useEffect(() => {
        if (data.length > 0) {
            const maxRowNum = Math.max(...data.map((row) => Number(row.id) || 0));
            setLastRowNum(maxRowNum);
        }
    }, [data]);

    const loadKeywordLinks = async (page = currentPage, pageSize = itemsPerPage, Fieldtype = fieldtype, Typetype = typetype, Searchtype = searchtype, Search = search) => {
        
        if (techdivId && !Fieldtype) {
            Fieldtype = techdivId;
        } else if (techdivId && Fieldtype) {
            Fieldtype = techdivId;
        }

        if (Typetype === 'all') {
            Typetype = '';
            Searchtype = '';

        }

        const request = {
            techFieldId: Number(Fieldtype),
            subCodeId: Typetype,
            searchType: Searchtype,
            keyword: Search,
        };

        try {
            const response = await getKeywordLinks(request, page - 1, pageSize);

            const sortedResponse = response.content.map((data, index) => ({
                ...data,
                order: response.totalElements - (page - 1) * pageSize - index, // 역순으로 매기기
            }));

            setKeywordsData(sortedResponse);
            setTotalRecords(response.totalElements);
            // 전체 페이지 수 계산 추가
            const totalPages = Math.ceil(response.totalElements / pageSize);
            setTotalPages(totalPages); // totalPages state 추가 필요
        } catch (error) {
            console.log('Failed to load keyword links:', error);
        }
    };

    useEffect(() => {
        if (showRoadMap) {
            setSearch('');
            setCurrentPage(1);
            setFieldType(Dropdown_Field[0].value);
            setTypeType(Dropdown_Type[0].value);
            setSearchType(Dropdown_Searchtype[0].value);
            loadKeywordLinks(currentPage);
        }
    }, [currentPage, showRoadMap]);

    // const loadIctPlanVersions = async () => {
    //     try {
    //         const response = await getIctPlanVersions();
    //         setIctPlanMastersdData(response);
    //     } catch (error) {
    //         console.log('Failed to load keyword links:', error);
    //     }
    // };

    // const loadIctPlanDetails = async () => {
    //     try {
    //         const response = await getIctPlanDetails({
    //             masterId: 1
    //         });
    //         setIctPlanDetailsdData(response);
    //     } catch (error) {
    //         console.log('Failed to load keyword links:', error);
    //     }
    // };

    // const loadGetLevel = async () => {
    //     const response = await getLevelDropDown({
    //         modelId: 105,
    //         levelId: 1
    //     });

    //     if (response) {
    //         setLevels(response);
    //     }
    // };

    // const handleUpdateModel = async () => {
    //     const response = await updateModel({
    //         modelId: 1,
    //         color: "#444",
    //         activeFla: "Y",
    //         deleteFlag: "N",
    //         displayOrder: "1"
    //     });
    //     console.log('response api update model', response)
    // };

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateModelDataType>({
        resolver: zodResolver(CreateModelDataSchema as any),
        defaultValues: {
            ...defaultFormData,
            files: [],
        },
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });
    const onSubmit = handleSubmit(async (data) => {
        handleCreateModel(rowData);
    });

    const handleUpdateViewModel = async () => {
        setIsDataVisualizationModalOpen(false);
        setIsLoading(true);

        const request = viewModels.map((model) => ({
            codeId: model.codeId,
            flag: model.flag,
        }));

        try {
            const response = await updateViewModel(request);
            console.log('response api update view model', response);
            fetchViewModels();
        } catch (error) {
            console.log('Failed to update view model:', error);
        }

        setIsLoading(false);

    };

    const handleDelete = async () => {
        setIsKeywordLinkDeleteModalOpen(false);
        if (selectedRows.size === 0) return;
        setIsLoading(true);

        const deleteRequest: DeleteKeywordLinkRequest = {
            keywordLinkIds: Array.from(selectedRows).map((id) => Number(id)), // Convert to number
        };

        try {
            await deleteKeywordLink(deleteRequest);
            await loadKeywordLinks(); // Reload data
        } catch (error) {
            console.log('Failed to delete:', error);
        }

        setSelectedRows(new Set());
        setSelectAll(false);
        setIsLoading(false);
    };

    useEffect(() => {
        if (initialData.length > 0) {
            const dataWithIds = initialData.map((row) => ({
                ...row,
                id: generateUUID(),
            }));
            setData(dataWithIds);
        }
    }, [initialData]);

    const handleSelectAll = () => {
        setSelectAll(!selectAll);
        if (!selectAll) {
            const allIds = new Set(keywordsData.map((item) => item.keywordLinkId));
            setSelectedRows(allIds);
        } else {
            setSelectedRows(new Set());
        }
    };

    const handleSelectRow = (id: number) => {
        setSelectedRows((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            setSelectAll(next.size === keywordsData.length);
            return next;
        });
    };

    const handleCheckboxChangeDropdown = (option) => {
        setCheckboxes((prev) => ({
            ...prev,
            [option]: !prev[option],
        }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const uploadedFile = e.target.files?.[0];

        if (uploadedFile) {
            setFile(uploadedFile);
        }

        // 파일 입력 요소를 리셋하여 같은 파일을 다시 선택할 수 있도록 함
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const labelStyle = 'w-32 text-right font-medium whitespace-nowrap';
    const handleCellClick = async (e: React.MouseEvent<HTMLElement>, data: KeywordLinkItem) => {
        e.preventDefault();
        handlegetKeywordLink(data.keywordLinkId);
        // loadIctPlanVersions()
        // loadIctPlanDetails()
        // loadGetLevel()
        setSelectedRow(data);
        setIsEdit(true);
        setShowDialog(true);
    };

    const handleCheckboxChange = async (index: number, checked: boolean) => {
        const newData = [...data];
        newData[index].activeFlag = checked ? 'Y' : 'N';
        setData(newData);

        if (newData[index].modelId === 0) {
            return;
        }

        const request: UpdateActiveFlagRequest = {
            modelId: newData[index].modelId,
            activeFlag: checked ? 'Y' : 'N',
        };

        try {
            await updateActiveFlag(request);
        } catch (error) {
            console.log('Failed to update active flag:', error);
        }
    };

    const handleAddRow = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const currentDate = `${year}-${month}-${day}`;

        const newRowNum = lastRowNum + 1;
        setLastRowNum(newRowNum);

        const newRow = {
            id: String(newRowNum), // UUID 대신 rowNum 사용
            modelId: 0,
            techDivId: 0,
            techDivName: '',
            fileName: '',
            filePath: '',
            csvUpdatedDate: currentDate,
            iconName: '',
            iconPath: '',
            displayOrder: 0,
            color: '',
            activeFlag: 'N',
            actions: false,
        };

        setData((prevData) => [newRow,...prevData ]);
        setNewRowIds((prev) => [String(newRowNum),...prev ]);
    };

    const handleCreateModel = async (row: ManageDataWithId) => {
        try {
            const reqDTO: CreateModelRequest = {
                techDivId: Number(row.techDivId),
                color: row.color || '#000000',
                activeFlag: 'Y',
            };
            console.log(reqDTO);

            setIsLoading(true);
            await createModel(reqDTO, csvfile, iconfile);
            fetchGetModels();

            setNewRowIds((prev) => prev.filter((id) => id !== row.id));
            setIconFile(null);
            setCsvFile(null);
            reset();
        } catch (error) {
            console.log('Failed to create model:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancelNewRow = (rowId: string) => {
        setData((prevData) => prevData.filter((row) => row.id !== rowId));
        setNewRowIds((prev) => prev.filter((id) => id !== rowId));
        setLastRowNum((prev) => prev - 1); // rowNum 감소
    };

    const handleCheckDeleteRow = async (rowId: string) => {
        setIsRow(rowId);
        setIsRowDeleteModalOpen(true);
    };

    const handleDeleteRow = async (rowId: string) => {
        setIsRowDeleteModalOpen(false);
        setIsLoading(true);

        const request: DeleteModelRequest = {
            modelId: Number(rowId),
        };

        try {
            await DeleteModels(request);
            setData((prevData) => prevData.filter((row) => row.id !== rowId));
            setNewRowIds((prev) => prev.filter((id) => id !== rowId));
            fetchGetModels();
        } catch (error) {
            console.log('Failed to delete model:', error);
        }

        setIsRow('');
        setIsLoading(false);
    };

    const handleCellChange = async (rowIndex: number, columnId: keyof ManageData, value: string) => {
        setData((prevData) => prevData.map((row, idx) => (idx === rowIndex ? { ...row, [columnId]: value } : row)));

        const modelId = data[rowIndex].modelId;
        const color = value;

        const request: UpdateColorRequest = {
            modelId: modelId,
            color: color,
        };

        if (columnId === 'color' && modelId !== 0) {
            try {
                await updateColor(request);
                setErrorColor({});
            } catch (error) {
                console.log('Failed to update color:', error);
            }
        }
    };

    const handleBackCurrent = () => {
        setChangeFile(false);
        setModifierData(false);
        setOpenCalssify(false);
    };

    const handlePageChange = (pageNumber: number): void => {
        setCurrentPage(pageNumber);
        loadKeywordLinks(pageNumber, itemsPerPage, fieldtype, typetype, searchtype, search);
    };

    const openAddDialog = () => {
        setSelectedRow(null);
        setIsEdit(false);
        setShowDialog(true);
    };

    const addStandardItem = () => {
        const newItem = {
            id: Date.now(),
            title: '',
            pageStart: '',
            pageEnd: '',
        };
        setStandardItems([...standardItems, newItem]);
    };

    const removeStandardItem = (id: number) => {
        setStandardItems(standardItems.filter((item) => item.id !== id));
    };

    const handleDownloadClick = async (row) => {
        setIsLoading(true);

        try {
            // API 호출
            const csvResponse = await DownloadCSVFile(row.original.modelId);
            const csvData = csvResponse.blob;
            let fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = `${row.original.fileName}`;
            }

            const blob = new Blob([csvData], { type: 'application/octet-stream' });

            // 다운로드 링크 생성
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = fileName;

            // 링크 클릭
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.log('다운로드 실패:', error);
        }

        setIsLoading(false);
    };

    const handlegetKeywordLink = async (keywordLinkId: number) => {
        const response = await getKeywordLink({
            keywordLinkId: keywordLinkId,
        });
        setKeywordData(response);
        console.log('response api keyword link', response);
    };

    const fetchGetModels = async () => {
        // 전체 데이터를 다시 불러오기 위해 useDateTable hook의 loadData 함수를 호출
        const modelsResponse = (await getModels({ upCodeId: 112 })) as unknown as DataModelsResponse[];

        // 새로운 데이터로 포맷팅
        const formattedData: ManageData[] = modelsResponse
            .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
            .map((item) => ({
                modelId: item.modelId,
                techDivId: item.techDivId,
                techDivName: item.techDivName || '',
                fileName: item.fileName,
                filePath: item.filePath || '',
                csvUpdatedDate: item.csvUpdatedDate.split('T')[0],
                iconName: item.iconName,
                iconPath: item.iconPath || '',
                displayOrder: item.displayOrder,
                color: item.color,
                activeFlag: item.activeFlag,
                actions: true,
            }));

        // 데이터 상태 업데이트
        setData(
            formattedData.map((item) => ({
                ...item,
                id: generateUUID(),
            }))
        );
    };

    const columns = useMemo<MRT_ColumnDef<ManageData>[]>(
        () => [
            {
                accessorKey: 'number',
                textAlign: 'center',
                header: '순서',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ row }) => <div className="whitespace-nowrap text-center">{row.index + 1}</div>,
            },
            {
                accessorKey: 'techDivName',
                header: '분야',
                textAlign: 'center',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ cell, row }) => {
                    const rowData = row.original as ManageDataWithId;

                    if (!rowData.actions) {
                        return (
                            <div className="flex w-32 flex-col items-center justify-center">
                                <select
                                    value={rowData.techDivId || '-'}
                                    onChange={(e) => {
                                        const selectedItem = techDivCode.find((item) => item.codeId === Number(e.target.value));
                                        if (selectedItem) {
                                            handleCellChange(row.index, 'techDivName', selectedItem.codeKrName);
                                            handleCellChange(row.index, 'techDivId', String(selectedItem.codeId));
                                            setValue(`techDivId`, selectedItem.codeId, { shouldValidate: true });
                                        }
                                    }}
                                    className={`w-full rounded border px-2 py-1 text-center ${errors.techDivId ? 'border-red-500' : ''}`}
                                >
                                    <option value="" hidden={true}>
                                        선택
                                    </option>
                                    {techDivCode.map((item) => (
                                        <option key={item.codeId} value={item.codeId}>
                                            {item.codeKrName}
                                        </option>
                                    ))}
                                </select>
                                {errors?.techDivId?.message && <ErrorMessage message={errors.techDivId.message} />}
                            </div>
                        );
                    }

                    return <div className="flex w-32 items-center justify-center">{cell.getValue() as string}</div>;
                },
            },
            {
                accessorKey: 'fileName',
                header: '데이터',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ cell, row }) => {
                    const fileInputRef = useRef<HTMLInputElement | null>(null);

                    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0] || null;
                        setCsvFile(file);

                        if (file) {
                            setValue('csvfile', file, { shouldValidate: true });
                            Papa.parse(file, {
                                complete: (results) => {
                                    if (results.errors.length > 0) {
                                        setValue('csvfile', null);
                                        const errorMessages = results.errors.map((err) => `Error at line ${err.row + 1}: ${err.message}`).join('\n');
                                        alert(`CSV Error:\n${errorMessages}`);
                                        if (fileInputRef.current) {
                                            fileInputRef.current.value = '';
                                        }
                                        setCsvFile(null);
                                        handleFileChange(e);
                                    } else {
                                        setCsvFile(file);
                                        handleFileChange(e);
                                    }
                                },
                                skipEmptyLines: true,
                            });
                        }
                    };

                    return (
                        <div className="whitespace-nowrap">
                            {cell.getValue() ? (
                                <div className="flex items-center justify-between">
                                    <p className="">{row.original.fileName}</p>
                                    <Box className="flex gap-1 pl-1">
                                        <Button
                                            className="tta-btn tta-btn--sm tta-btn-primary"
                                            onClick={() => {
                                                setModelId(row.original.modelId);
                                                setExistFileName(row.original.fileName);
                                                setChangeFile(true);
                                            }}
                                        >
                                            파일변경
                                        </Button>
                                        <Button
                                            className="tta-btn tta-btn--sm tta-btn-secondary"
                                            onClick={() => {
                                                handleDownloadClick(row);
                                            }}
                                        >
                                            다운로드
                                        </Button>
                                        <Button
                                            className="tta-btn tta-btn--sm tta-btn-primary"
                                            onClick={() => {
                                                setModelId(row.original.modelId);
                                                setShowTaleAI(true);
                                            }}
                                        >
                                            AI업데이트
                                        </Button>
                                    </Box>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <form className="flex w-full items-center gap-4">
                                        <div className="flex-grow">
                                            <input
                                                type="text"
                                                id="attachment"
                                                placeholder="파일을 첨부해주세요"
                                                value={csvfile?.name || ''}
                                                readOnly
                                                className={`block w-full rounded border px-2 py-1 text-center ${errors.csvfile ? 'border-red-500' : ''}`}
                                            />
                                            {errors?.csvfile?.message && <ErrorMessage message={errors.csvfile.message as any} />}
                                        </div>
                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".csv" onChange={handleFileSelect} className="hidden" />
                                        <Button className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => fileInputRef.current?.click()}>
                                            파일첨부
                                        </Button>
                                    </form>
                                </div>
                            )}
                        </div>
                    );
                },
            },
            {
                accessorKey: 'csvUpdatedDate',
                header: '데이터 등록일',
                textAlign: 'center',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ cell }) => <div className="text-center">{(cell.getValue() as string) || '-'}</div>,
            },
            {
                accessorKey: 'iconName',
                header: '기술아이콘',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ cell, row }) => {
                    const fileInputRef = React.useRef<HTMLInputElement>(null);
                    const [fileName, setFileName] = React.useState(row.original.iconName || '');

                    const handleUpdateIconImg = async (file: File) => {
                        if (!file) return;

                        if (row.original.modelId === 0) {
                            return;
                        }

                        const reqDTO = {
                            modelId: row.original.modelId,
                        };

                        try {
                            const response = await updateIconImg(file, reqDTO);
                            console.log('API 호출 결과:', response);

                            fetchGetModels();
                        } catch (error) {
                            console.log('API 호출 오류:', error);
                        }
                    };

                    // 파일 선택 이벤트 처리
                    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0] || null;

                        setIconFile(file);
                        setValue('iconfile', file, { shouldValidate: true });
                        if (file) {
                            setFileName(file.name);
                            await handleUpdateIconImg(file);
                        }
                    };

                    // 파일 선택 창 열기
                    const handleChangeClick = () => {
                        fileInputRef.current?.click();
                    };

                    return (
                        <div className="flex w-full items-center justify-between gap-3">
                            {fileName ? (
                                <p className="whitespace-nowrap">{fileName}</p>
                            ) : (
                                <div>
                                    <p className="whitespace-nowrap text-gray-500">파일을 첨부해주세요</p>
                                    {errors?.iconfile?.message && <ErrorMessage message={errors.iconfile.message as any} />}
                                </div>
                            )}

                            <input type="file" ref={fileInputRef} onChange={handleFileSelect} accept="image/*" className="hidden" />

                            <Button className="tta-btn tta-btn--sm tta-btn-primary" onClick={handleChangeClick}>
                                {fileName ? '변경' : '첨부'}
                            </Button>
                        </div>
                    );
                },
                size: 200,
            },
            {
                accessorKey: 'color',
                header: '색상',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ cell, row }) => {
                    const colorValue = cell.getValue() as string;
                    const defaultColor = colorValue.startsWith('#') ? colorValue : `#${colorValue}`;
                    const finalColor = defaultColor === '#' ? '#000000' : defaultColor;
                    setValue('color', '#000000');
                    return (
                        <ColorPicker
                            value={finalColor}
                            onChange={(newColor) => {
                                handleCellChange(row.index, 'color', newColor), setValue('color', newColor ? newColor : '#000000', { shouldValidate: true });
                            }}
                            showButton={true}
                            errors={errors.color?.message}
                        />
                    );
                },
                size: 60,
            },
            {
                accessorKey: 'activeFlag',
                header: '표출여부',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ row }) => (
                    <label className="flex justify-center">
                        <input
                            type="checkbox"
                            className="form-checkbox"
                            checked={row.original.activeFlag ? row.original.activeFlag === 'Y' : false}
                            onChange={(e) => handleCheckboxChange(row.index, e.target.checked)}
                            defaultChecked
                        />
                    </label>
                ),
            },
            {
                id: 'actions',
                header: '관리',
                enableSorting: false,
                enableFiltering: false,
                Cell: ({ row }) => {
                    useEffect(() => {
                        setRowData(row.original as ManageDataWithId);
                    }, [row.original]);
                    const isNewRow = newRowIds.includes((row.original as ManageDataWithId).id);
                    return (
                        <Box className="flex gap-1" style={{ justifyContent: 'center' }}>
                            {!row.original.actions ? (
                                <>
                                    <Button
                                        type="button"
                                        className="tta-btn tta-btn--sm tta-btn-primary"
                                        onClick={() => {
                                            onSubmit();
                                        }}
                                    >
                                        저장
                                    </Button>
                                    <Button className="tta-btn tta-btn--sm tta-btn-secondary]" onClick={() => handleCancelNewRow((row.original as ManageDataWithId).id)}>
                                        취소
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        className="tta-btn tta-btn--sm tta-btn-primary"
                                        onClick={() => {
                                            setFieldType(row.original.techDivId);
                                            setTechDivId(row.original.techDivId);
                                            setModelId(row.original.modelId);
                                            setTechDivName(row.original.techDivName);
                                            setOpenCalssify(true);
                                        }}
                                    >
                                        분류설정
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            setModelId(row.original.modelId);
                                            setCurrentPage(1);
                                            setFieldType(row.original.techDivId);
                                            setTechDivId(row.original.techDivId);
                                            loadKeywordLinks(currentPage, itemsPerPage, row.original.techDivId, '', '', '');
                                            setShowRoadMap(true);
                                        }}
                                        className="tta-btn tta-btn--sm tta-btn-secondary"
                                    >
                                        로드맵/전략맵 키워드 연결
                                    </Button>
                                    <Button
                                        className="tta-btn tta-btn--sm tta-btn-delete"
                                        // onClick={() => setIsRowDeleteModalOpen(true)}
                                        onClick={() => handleCheckDeleteRow(String((row.original as ManageDataWithId).modelId))}
                                    >
                                        분야삭제
                                    </Button>
                                </>
                            )}
                        </Box>
                    );
                },
            },
        ],
        [data, errors, csvfile, iconfile, rowData]
    );

    const fetchViewModels = async () => {
        const response = await getViewModels({ upCodeId: 151 });
        setViewModels(response);
    };

    useEffect(() => {
        fetchViewModels();
    }, []);

    // 드래그 앤 드롭 후 순서 업데이트 처리
    const handleOrderUpdate = async (reorderedData: ManageDataWithId[]) => {
        try {
            const updateRequests = reorderedData.map((item, index) => ({
                modelId: item.modelId,
                displayOrder: index + 1,
            }));

            await updateDisplayOrder(updateRequests);
            setData(reorderedData);
        } catch (error) {
            console.log('Failed to update display order:', error);
        }
    };

    // 초기 데이터 로드를 위한 useEffect 추가
    useEffect(() => {
        const loadInitialData = async () => {
            const response = await getModels({ upCodeId: 112 });
            const formattedData = response.map((item) => ({
                id: generateUUID(),
                modelId: item.modelId,
                techDivId: item.techDivId,
                techDivName: item.techDivName || '',
                fileName: item.fileName,
                filePath: item.filePath || '',
                csvUpdatedDate: item.csvUpdatedDate.split('T')[0],
                iconName: item.iconName,
                iconPath: item.iconPath || '',
                displayOrder: item.displayOrder,
                color: item.color,
                activeFlag: item.activeFlag,
                actions: true,
            }));
            setData(formattedData);
        };
        loadInitialData();
    }, []);

    const handleLeftClick = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                left: scrollContainerRef.current.scrollLeft - 300,
                behavior: 'smooth',
            });
        }
    };

    const handleRightClick = (e: React.MouseEvent<HTMLDivElement>) => {
        e.stopPropagation();
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                left: scrollContainerRef.current.scrollLeft + 300,
                behavior: 'smooth',
            });
        }
    };

    return (
        <>
            {!showRoadMap && !changeFile && !modifierData && !openCalssify && (
                <div className="pt-5">
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                         <h1 className="text-xl font-bold text-gray-900">데이터 목록</h1>
                            <div className="flex items-center gap-2">
                                <div className='border border-gray-300 rounded-md p-1' onClick={handleLeftClick}>
                                    <ChevronLeftIcon className="h-4 w-4 text-gray-500" />
                                </div>
                                <div className='border border-gray-300 rounded-md p-1' onClick={handleRightClick}>
                                    <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <UpdateFormButton type="button" text="데이터 수정" onClick={() => setModifierData(true)} />
                            <CreateFormButton type="button" text="분야 추가" onClick={handleAddRow} />
                        </div>
                    </div>
                    <div className="relative w-full overflow-x-auto" ref={scrollContainerRef}>
                        <MantineReactTable
                            autoResetPageIndex={false}
                            columns={columns}
                            data={data}
                            enableRowOrdering
                            enableColumnActions={false}
                            enableColumnFilters={false}
                            enablePagination={false}
                            enableBottomToolbar={false}
                            enableTopToolbar={false}
                            mantineRowDragHandleProps={({ table }) => ({
                                onDragEnd: () => {
                                    const { draggingRow, hoveredRow } = table.getState();
                                    if (hoveredRow && draggingRow) {
                                        const newData = [...data];
                                        newData.splice((hoveredRow as MRT_Row<ManageData>).index, 0, newData.splice(draggingRow.index, 1)[0]);
                                        handleOrderUpdate(newData);
                                    }
                                },
                            })}
                            mantineTableBodyRowProps={({ row, table }) => {
                                const { draggingRow, hoveredRow } = table.getState();

                                return {
                                    className: `
                                        ${hoveredRow?.id === row.id ? 'border-2 border-dashed border-blue-600' : ''}
                                        ${draggingRow?.id === row.id ? 'border-2 border-solid border-grey-200' : ''}
                                    `,
                                };
                            }}
                            mantineTableProps={{
                                className:
                                    '[&_.mantine-TableHeadCell-Content]:justify-center [&_.mantine-TableHeadCell-Content]:items-center [&_.mantine-TableHeadCell-Content]:text-center [&_.mantine-Table-td]:whitespace-nowrap [&_.mantine-Table-th]:whitespace-nowrap [&_.mantine-TableHeadCell-Content]:whitespace-nowrap',
                            }}
                            localization={{
                                move: '순서 변경'
                            }}
                        />
                    </div>
                    <br />
                    <h1 className="mb-4 text-xl font-bold text-gray-900">데이터 시각화 형태</h1>
                    <div className="w-full">
                        <div className="w-full border-collapse">
                            <div className="grid grid-cols-4 border-b">
                                <div className="flex items-center justify-center border-l border-r border-t p-4">구조모델 형태</div>

                                {viewModels.map((model) => (
                                    <div className="flex flex-col items-center justify-center gap-2 border-r border-t p-4">
                                        {model.name}
                                        {/* <div className="mb-4">
                                            <Image src="/cms/assets/images/block1.png" alt="Block Model" width={24} height={24} />
                                        </div> */}
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-4 border-b">
                                <div className="border-l border-r p-4">
                                    <div className="flex flex-col items-center justify-center">표출 여부</div>
                                </div>

                                {viewModels.map((model) => (
                                    <div key={model.codeId} className="flex grow flex-col items-center border-r p-4">
                                        <div className="flex items-center gap-4">
                                            <label className="tta-radio">
                                                표출
                                                <input
                                                    type="radio"
                                                    name={`block-${model.codeId}`}
                                                    // className="form-radio text-blue-600"
                                                    checked={model.flag === 'Y'}
                                                    onChange={() => setViewModels((prevViewModels) => prevViewModels.map((vm) => (vm.codeId === model.codeId ? { ...vm, flag: 'Y' } : vm)))}
                                                />
                                                <span className="tta-radio--checkmark"></span>
                                            </label>
                                            <label className="tta-radio">
                                                미표출
                                                <input
                                                    type="radio"
                                                    name={`block-${model.codeId}`}
                                                    // className="form-radio text-blue-600"
                                                    checked={model.flag === 'N'}
                                                    onChange={() => setViewModels((prevViewModels) => prevViewModels.map((vm) => (vm.codeId === model.codeId ? { ...vm, flag: 'N' } : vm)))}
                                                />
                                                <span className="tta-radio--checkmark"></span>
                                            </label>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-6 flex justify-center">
                            <UpdateFormButton type="button" text="적용" onClick={() => setIsDataVisualizationModalOpen(true)} />
                        </div>
                    </div>{' '}
                </div>
            )}
            {showRoadMap && (
                <div>
                    <div className="table-responsive mb-5">
                        <h1 className="my-6 text-lg font-bold">로드맵/전략맵 키워드 연결 관리</h1>
                        <div className="mb-6 flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            <div className="flex h-10 w-full cursor-default items-center rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4">
                                {Dropdown_Field.find((col) => col.value === techdivId)?.accessor || 'N/A'}
                            </div>

                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                value={typetype}
                                onChange={(e) => {
                                    setTypeType(e.target.value);
                                    setCurrentPage(1);
                                    if (e.target.value === '162') {
                                        setSearchType('target_tech_name');
                                        loadKeywordLinks(currentPage, itemsPerPage, fieldtype, e.target.value, 'target_tech_name', search);
                                    } else if (e.target.value === '163') {
                                        setSearchType('focused_std_item_name');
                                        loadKeywordLinks(currentPage, itemsPerPage, fieldtype, e.target.value, 'focused_std_item_name', search);
                                    } else if (e.target.value === 'all') {
                                        setSearchType('');
                                        loadKeywordLinks(currentPage, itemsPerPage, fieldtype, e.target.value, '', search);
                                    } else {
                                        setSearchType(e.target.value);
                                        loadKeywordLinks(currentPage, itemsPerPage, fieldtype, e.target.value, searchtype, search);
                                    }
                                }}
                            >
                                {Dropdown_Type.map((col, i) => (
                                    <option key={i} value={col.value} hidden={col.value === ''}>
                                        {col.accessor}
                                    </option>
                                ))}
                            </select>

                            <select
                                className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[250px] sm:px-4"
                                value={searchtype}
                                onChange={(e) => {
                                    if (typetype === '162') {
                                        setSearchType('target_tech_name');
                                    } else if (typetype === '163') {
                                        setSearchType('focused_std_item_name');
                                    } else {
                                        setSearchType(e.target.value);
                                    }
                                }}
                                disabled={!(typetype === '162' || typetype === '163')}
                            >
                                {typetype === '162' ? (
                                    <option value="target_tech_name">표준화 대상 기술명</option>
                                ) : typetype === '163' ? (
                                    <option value="focused_std_item_name">중점 표준화 항목명</option>
                                ) : (
                                    Dropdown_Searchtype.map((col, i) => (
                                        <option key={i} value={col.value} hidden={col.value === ''} disabled style={{ color: '#999' }}>
                                            {col.accessor}
                                        </option>
                                    ))
                                )}
                            </select>

                            <div className="w-full">
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="form-input rounded-md"
                                        placeholder="검색어 입력"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                setCurrentPage(1);
                                                loadKeywordLinks(currentPage, itemsPerPage, fieldtype, typetype, searchtype, search);
                                            }
                                        }}
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-primary text-nowrap rounded-md bg-blue-600 text-white"
                                        onClick={() => {
                                            setCurrentPage(1);
                                            loadKeywordLinks(currentPage, itemsPerPage, fieldtype, typetype, searchtype, search);
                                        }}
                                    >
                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                    </button>
                                </div>
                            </div>
                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th className="text-center">
                                        <input type="checkbox" className="form-checkbox" checked={selectAll} onChange={handleSelectAll} />
                                    </th>
                                    <th className="text-center">No</th>
                                    <th className="text-center">분야</th>
                                    <th className="text-center">Lv.1</th>
                                    <th className="text-center">Lv.2</th>
                                    <th className="text-center">Lv.3</th>
                                    <th className="text-center">Lv.4</th>
                                    <th className="text-center">Lv.5</th>
                                    <th className="text-center">Lv.6</th>
                                    <th className="text-center">Lv.7</th>
                                    <th className="text-center">종류</th>
                                    <th className="text-center">버전</th>
                                    <th className="min-w-[100px] text-center">
                                        {'전략 검색'}
                                        <br />
                                        {'기준 페이지'}
                                    </th>
                                    <th className="text-center">표준화 대상 기술명</th>
                                    <th className="max-w-[140px] text-center">중점 표준화 항목명</th>
                                </tr>
                            </thead>
                            <tbody>
                                {keywordsData.map((data, index) => (
                                    <tr key={`${data.keywordLinkId}-${index}`} onClick={(e) => handleCellClick(e, data)} className="cursor-pointer hover:bg-gray-100">
                                        <td className="whitespace-nowrap text-center" onClick={(e) => e.stopPropagation()}>
                                            <input type="checkbox" className="form-checkbox" checked={selectedRows.has(data.keywordLinkId)} onChange={() => handleSelectRow(data.keywordLinkId)} />
                                        </td>
                                        <td className="whitespace-nowrap text-center">{data.rowNum}</td>
                                        <td className="whitespace-nowrap text-center">{data.techFieldNm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId1Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId2Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId3Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId4Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId5Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId6Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.levelId7Nm}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCodeNm}</td>
                                        <td className="whitespace-nowrap text-center">{data.version}</td>
                                        <td className="whitespace-nowrap text-center">{data.targetTechStartPage ? `${data.targetTechStartPage}-${data.targetTechEndPage}`
                                                                                    : data.focusedStdItems && data.focusedStdItems.length > 0 ? `${Math.min(...data.focusedStdItems.map(item => item.startPage))}-${Math.max(...data.focusedStdItems.map(item => item.endPage))}` : ''}</td>
                                        <td className="whitespace-nowrap text-center">{data.targetTechName}</td>
                                        <td className="group relative text-center">
                                            <div
                                                className="max-w-[200px] truncate whitespace-nowrap"
                                                title={data.focusedStdItems?.map((item) => item.itemName).join(', ')} // 툴크으로 전체 내용 표시
                                            >
                                                {data.focusedStdItems?.length > 0 ? data.focusedStdItems.map((item) => item.itemName).join(', ') : ''}
                                            </div>
                                            {data.focusedStdItems?.length > 0 && (
                                                <div className="invisible absolute left-0 z-50 w-auto min-w-[200px] whitespace-normal rounded bg-black p-2 text-white opacity-0 group-hover:visible group-hover:opacity-100">
                                                    {data.focusedStdItems.map((item) => item.itemName).join(', ')}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-4 flex items-center justify-center">
                        <div className="flex items-center gap-2">
                            <button className="btn btn-outline-primary px-3" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                                &lt;
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <button key={page} className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline-primary'} px-3`} onClick={() => handlePageChange(page)}>
                                    {page}
                                </button>
                            ))}

                            <button className="btn btn-outline-primary px-3" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                                &gt;
                            </button>
                        </div>
                    </div>
                    <div className="mt-4 flex items-center justify-end">
                        <div className="flex gap-2">
                            <ListFormButton
                                text="목록"
                                type="button"
                                onClick={() => {
                                    setShowRoadMap(false);
                                }}
                            />
                            <DeleteFormButton text="삭제" type="button" onClick={() => setIsKeywordLinkDeleteModalOpen(true)} disabled={selectedRows.size === 0} />
                            <CreateFormButton text="등록" type="button" onClick={openAddDialog} />
                        </div>
                    </div>
                </div>
            )}
            {changeFile && <ChangeFile onBack={handleBackCurrent} modelId={modelId} setData={setData} existFileName={existFileName} />}
            {modifierData && <ModifierData onBack={handleBackCurrent} />}
            {openCalssify && <HierarchyLevels onBack={handleBackCurrent} setOpenCalssify={setOpenCalssify} modelId={modelId} techDivName={techDivName} />}

            <RoadmapDialog
                showDialog={showDialog}
                setShowDialog={setShowDialog}
                isEdit={isEdit}
                selectedRow={keywordData}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                standardItems={standardItems}
                setStandardItems={setStandardItems}
                addStandardItem={addStandardItem}
                // removeStandardItem={removeStandardItem}
                techdivId={techdivId}
                modelId={modelId}
                onSuccess={() => loadKeywordLinks(currentPage)}
            />
            <DetailedDialog
                showDetailed={showDetailed}
                setShowDetailed={setShowDetailed}
                standardItems={standardItems}
                setStandardItems={setStandardItems}
                addStandardItem={addStandardItem}
                removeStandardItem={removeStandardItem}
                labelStyle={labelStyle}
            />
            <TableAIUpdate showTaleAI={showTaleAI} setShowTaleAI={setShowTaleAI} modelId={modelId} />

            {/* 데이터 시각화 형태 적용 확인 */}
            <CheckModal
                isOpen={isDataVisualizationModalOpen}
                onClose={() => setIsDataVisualizationModalOpen(false)}
                onConfirm={handleUpdateViewModel}
                type="update"
                title="데이터 시각화 형태 적용"
                message="데이터 시각화 형태를 적용하시겠습니까?"
            />

            <CheckModal isOpen={isKeywordLinkDeleteModalOpen} onClose={() => setIsKeywordLinkDeleteModalOpen(false)} onConfirm={handleDelete} type="delete" />

            <CheckModal isOpen={isRowDeleteModalOpen} onClose={() => setIsRowDeleteModalOpen(false)} onConfirm={() => handleDeleteRow(isRow)} type="delete" />
            
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default ComponentsTab2;
