import ColorPicker from '@/components/colorPicker';
import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import { useApiPortals } from '@/services/icts';
import { IRootState } from '@/store';
import { DataModelsResponse, GetViewModelsResponse, IctPlanDetailResponse, IctPlanMastersResponse, KeywordLinkItem } from '@/types/icts/types';
import { DeleteKeywordLinkRequest } from '@/types/parameters';
import { Button } from '@headlessui/react';
import { Box } from '@mantine/core';
import { MantineReactTable, MRT_ColumnDef, MRT_Row } from 'mantine-react-table';
import Image from 'next/image';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import ClassifyDialog from '../children-tab2/classify-dialog';
import DetailedDialog from '../children-tab2/detailed-dialog';
import RoadmapDialog from '../children-tab2/roadmap-dialog';
import TableAIUpdate from '../children-tab2/table-AI-update';
import ChangeFile from './components-tab2/change-file';
import ModifierData from './components-tab2/modifier-data';
import { ManageData, tableData, useDateTable } from './makeDataTab2';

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


const ComponentsTab2 = () => {
    const { getKeywordLinks, deleteKeywordLink, getIctPlanMasters, getIctPlanDetails, getLevel, getViewModels,
        updateKeywordLink, getKeywordLink, updateModel, updateViewModel, updateIconImg, getModels, DownloadCSVFile } = useApiPortals();
    const [keywordData, setKeywordData] = useState<KeywordLinkItem[]>([]);
    const [ictPlanMastersData, setIctPlanMastersdData] = useState<IctPlanMastersResponse>();
    const [ictPlanDetailsData, setIctPlanDetailsdData] = useState<IctPlanDetailResponse>();
    const [levels, setLevels] = useState<any>([]);

    const [showRoadMap, setShowRoadMap] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 10;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const totalItems = keywordData?.length || 0;
    const totalPages = Math.ceil(tableData.length / itemsPerPage);
    const currentItems = keywordData?.slice(indexOfFirstItem, indexOfLastItem) || [];
    const { data: initialData, loading } = useDateTable(10);
    const [modelId, setModelId] = useState<number | undefined>(undefined);
    const [viewModels, setViewModels] = useState<GetViewModelsResponse[]>([]);

    const [data, setData] = useState<ManageDataWithId[]>([]);
    const [changeFile, setChangeFile] = useState<boolean>(false);
    const [modifierData, setModifierData] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState(false);
    const [openCalssify, setOpenCalssify] = useState(false);
    const [showTaleAI, setShowTaleAI] = useState(false);
    const [selectedRow, setSelectedRow] = useState<KeywordLinkItem | null>(null);
    const [showDetailed, setShowDetailed] = useState(false);
    const [standardItems, setStandardItems] = useState([{ id: 1, title: '예시 중점 항목 1', pageStart: '21', pageEnd: '31' }]);
    const [search, setSearch] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [file, setFile] = useState<File | null>(null);
    const [newRowIds, setNewRowIds] = useState<string[]>([]);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());
    const [selectAll, setSelectAll] = useState(false);
    const [checkboxes, setCheckboxes] = useState({
        '로드맵/전략맵': false,
        활용맵: false,
    });

    const loadKeywordLinks = async () => {
        try {
            const response = await getKeywordLinks({
                techField: 2,
                subCodeId: 1,
                description: "target or item",
                keyWord: ""
            });
            setKeywordData(response.content); // Lấy array từ response.content
            setShowRoadMap(true);
        } catch (error) {
            console.error('Failed to load keyword links:', error);
        }
    };

    const loadIctPlanMasters = async () => {
        try {
            const response = await getIctPlanMasters();
            setIctPlanMastersdData(response); // Lấy array từ response.content
        } catch (error) {
            console.error('Failed to load keyword links:', error);
        }
    };

    const loadIctPlanDetails = async () => {
        try {
            const response = await getIctPlanDetails({
                masterId: 1
            });
            setIctPlanDetailsdData(response); // Lấy array từ response.content
        } catch (error) {
            console.error('Failed to load keyword links:', error);
        }
    };

    const loadGetLevel = async () => {
        const response = await getLevel({
            levelId: 1,
            modelId: 1

        });

        if (response) {
            setLevels(response);
        }
    };

    const handleUpdateModel = async () => {
        const response = await updateModel({
            modelId: 1,
            color: "#444",
            activeFla: "Y",
            deleteFlag: "N",
            displayOrder: "1"
        });
        console.log('response api update model', response)
    };
    
    const handleUpdateViewModel = async () => {
        try {
            const response = await updateViewModel(viewModels);
            console.log('response api update view model', response)
            fetchViewModels()
        } catch (error) {
            console.error('Failed to update view model:', error);
        }
    };

    const handleDelete = async () => {
        if (selectedRows.size === 0) return;

        const deleteRequest: DeleteKeywordLinkRequest = {
            keywordIds: Array.from(selectedRows).map(id => Number(id)) // Convert to number
        };

        try {
            await deleteKeywordLink(deleteRequest);
            await loadKeywordLinks(); // Reload data
            setSelectedRows(new Set());
            setSelectAll(false);
        } catch (error) {
            console.error('Failed to delete:', error);
        }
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
            const allIds = new Set(keywordData.map(item => item.keywordLinkId));
            setSelectedRows(allIds);
        } else {
            setSelectedRows(new Set());
        }
    };

    const handleSelectRow = (id: number) => {
        setSelectedRows(prev => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            setSelectAll(next.size === keywordData.length);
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
    };

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const labelStyle = 'w-32 text-right font-medium whitespace-nowrap';
    const handleCellClick = (e: React.MouseEvent<HTMLElement>, data: KeywordLinkItem) => {
        e.preventDefault();
        loadIctPlanMasters()
        loadIctPlanDetails()
        loadGetLevel()
        setSelectedRow(data);
        setIsEdit(true);
        setShowDialog(true);
    };

    const handleCheckboxChange = (index: number, checked: boolean) => {
        const newData = [...data];
        newData[index].display = checked;
        setData(newData);
    };

    const handleAddRow = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        const currentDate = `${year}-${month}-${day}`;

        const newRowId = crypto.randomUUID(); // Generate unique ID
        const newRow = {
            id: newRowId,
            field: '',
            dataName: '',
            registerDate: currentDate,
            icon: '',
            color: '',
            display: true,
            actions: false,
        };

        setData((prevData) => [...prevData, newRow]);
        setNewRowIds((prev) => [...prev, newRowId]);
    };

    const handleDeleteRow = (rowId: string) => {
        setData((prevData) => prevData.filter((row) => row.id !== rowId));
        setNewRowIds((prev) => prev.filter((id) => id !== rowId));
    };

    const handleFileUpload = (rowIndex: number, file?: File) => {
        if (file) {
            setData((prevData) => prevData.map((row, idx) => (idx === rowIndex ? { ...row, icon: file.name } : row)));
        }
    };

    const handleCellChange = (rowIndex: number, columnId: keyof ManageData, value: string) => {
        setData((prevData) => prevData.map((row, idx) => (idx === rowIndex ? { ...row, [columnId]: value } : row)));
    };

    const handleBackCurrent = () => {
        setChangeFile(false);
        setModifierData(false);
    };

    const handlePageChange = (pageNumber: number): void => {
        setCurrentPage(pageNumber);
    };

    const getPageNumbers = (): number[] => {
        const pages: number[] = [];
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
        return pages;
    };

    const openAddDialog = () => {
        setSelectedRow(null);
        setIsEdit(false);
        setShowDialog(true);
        loadIctPlanMasters()
        loadIctPlanDetails()
        loadGetLevel()
    };

    const addStandardItem = () => {
        const newItem = {
            id: Date.now(),
            title: `예시 중점 항목 ${standardItems.length + 1}`,
            pageStart: '',
            pageEnd: '',
        };
        setStandardItems([...standardItems, newItem]);
    };

    const removeStandardItem = (id: number) => {
        setStandardItems(standardItems.filter((item) => item.id !== id));
    };

    // const handleDownloadClick = () => {
    //     const link = document.createElement('a');
    //     link.href = 'industry.csv';
    //     link.download = `example.csv`;
    //     document.body.appendChild(link);
    //     link.click();
    //     document.body.removeChild(link);
    // };

    const handleDownloadClick = async (row) => {
        try {
            // API 호출
            console.log('csvData')
            const csvData = await DownloadCSVFile(row.original.modelId);
            console.log('csvData', csvData)

            // Blob 생성
            const blob = new Blob([csvData], { type: 'text/csv' });

            // 다운로드 링크 생성
            const link = document.createElement('a');
            link.href = window.URL.createObjectURL(blob);
            link.download = `${row.original.fileName}`;

            // 링크 클릭
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (error) {
            console.error('다운로드 실패:', error);
        }
    };


    const handleUpdateKeywordLink = async () => {
        const response = await updateKeywordLink({
            keywordLinkId: 2,
            techField: 2,
            subCodeId: 1,
            version: 2024,
            targetTechName: "표준화대상기술명",
            startPage: 12,
            endPage: 24,
            ictDetailId: 1,
            levelId: 2,
            levelId1: 1,
            levelId2: 1,
            levelId3: 1,
            levelId4: 1,
            levelId5: 1,
            itemList: [
                {
                    itemName: "항목명",
                    startPage: 1,
                    endPage: 4,
                    focusedStdItemId: 4
                }
            ]
        });
        console.log('response api update keyword link', response)
    };

    const handlegetKeywordLink = async () => {
        const response = await getKeywordLink({
            keywordLinkId: 1
        });
        console.log('response api keyword link', response)
    };

    const columns = useMemo<MRT_ColumnDef<ManageData>[]>(
        () => [
            {
                accessorKey: 'number',
                header: '순서',
                Cell: ({ row }) => (
                    <div className="whitespace-nowrap text-center">
                        {row.index + 1}
                    </div>
                ),
            },
            {
                accessorKey: 'techDivName',
                header: '분야',
                textAlign: 'center',
                Cell: ({ cell }) => (
                    <div className="whitespace-nowrap text-center">
                        {cell.getValue() as string || '-'}
                    </div>
                ),
            },
            {
                accessorKey: 'fileName',
                header: '데이터',
                Cell: ({ cell, row }) => {
                    return (
                        <div className="whitespace-nowrap">
                            {cell.getValue() ? (
                                <div className="flex w-full items-center justify-between">
                                    <p className="">{row.original.fileName}</p>
                                    <Box className="flex gap-1">
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => { setModelId(row.original.modelId); setChangeFile(true) }}>
                                            파일변경
                                        </Button>
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => {handleDownloadClick(row)}}>
                                            다운로드
                                        </Button>
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => setShowTaleAI(true)}>
                                            AI업데이트
                                        </Button>
                                    </Box>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <form className="flex items-center gap-4">
                                        <div className="flex grow items-center">
                                            <input
                                                type="text"
                                                id="attachment"
                                                placeholder="파일명을 입력해주세요"
                                                value={file ? file.name : ''}
                                                readOnly
                                                className="block w-28 rounded border px-2 py-1"
                                            />
                                        </div>
                                        <input ref={fileInputRef} id="fileInput" type="file" accept=".pdf, .docx" onChange={handleFileChange} className="hidden" />
                                        <Button className="btn btn-primary h-auto text-nowrap px-3 py-1 text-[8px]" onClick={handleUploadClick}>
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
                Cell: ({ cell }) => (
                    <div className="text-center">
                        {cell.getValue() as string || '-'}
                    </div>
                ),            
            },
            {
                accessorKey: 'iconName',
                header: '기술아이콘',
                Cell: ({ cell, row }) => {
                    const fileInputRef = React.useRef<HTMLInputElement>(null);
            
                    const handleUpdateIconImg = async (file: File) => {
                        if (!file) return;
            
                        const reqDTO = {
                            modelId: row.original.modelId,
                        };
                        
                        try {
                            const response = await updateIconImg(file, reqDTO);
                            console.log('API 호출 결과:', response);
                            
                            // 전체 데이터를 다시 불러오기 위해 useDateTable hook의 loadData 함수를 호출
                            const modelsResponse = (await getModels({upCodeId: 112})) as unknown as DataModelsResponse[];
                            
                            // 새로운 데이터로 포맷팅
                            const formattedData: ManageData[] = modelsResponse
                                .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0))
                                .map((item) => ({
                                    modelId: item.modelId,
                                    techDivId: item.techDivId,
                                    techDivName: item.techDivName || '',
                                    fileName: item.fileName,
                                    filePath: item.filePath || '',
                                    csvUpdatedDate: item.csvUpdatedDate.split("T")[0],
                                    iconName: item.iconName,
                                    iconPath: item.iconPath || '',
                                    displayOrder: item.displayOrder,
                                    color: item.color,
                                    activeFlag: item.activeFlag,
                                    actions: true,
                            }));

                            // 데이터 상태 업데이트
                            setData(formattedData.map(item => ({
                                ...item,
                                id: generateUUID()
                            })));

                        } catch (error) {
                            console.error('API 호출 오류:', error);
                        }
                    };
                    
                    // 파일 선택 이벤트 처리
                    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (file) {
                            await handleUpdateIconImg(file); // 파일 선택 시 바로 API 호출
                        }
                    };
            
                    // 파일 선택 창 열기
                    const handleChangeClick = () => {
                        fileInputRef.current?.click();
                    };
            
                    return (
                        <>
                            {cell.getValue() ? (
                                <div className="flex w-full items-center justify-between gap-3">
                                    <p className="whitespace-nowrap">{row.original.iconName}</p>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileSelect}
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <Button
                                        className="btn btn-success h-auto min-w-8 whitespace-nowrap px-3 py-1 text-[8px]"
                                        onClick={handleChangeClick}
                                    >
                                        변경
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <p>파일이 없습니다.</p>
                                </div>
                            )}
                        </>
                    );
                },
                size: 200,
            },
            
            {
                accessorKey: 'color',
                header: '색상',
                Cell: ({ cell, row }) => {
                    const colorValue = cell.getValue() as string;
                    return (
                        <ColorPicker
                            value={colorValue.startsWith('#') ? colorValue : `#${colorValue}`}
                            onChange={(newColor) => handleCellChange(row.index, 'color', newColor)}
                            showButton={true} // 색상 변경 버튼 활성화
                        />
                    );
                },
                size: 60,
            },
            {
                accessorKey: 'activeFlag',
                header: '표시',
                Cell: ({ row }) => (
                    <label className="flex justify-center">
                        <input 
                            type="checkbox" 
                            className="form-checkbox"
                            checked={row.original.activeFlag ? row.original.activeFlag==='Y' : false} 
                            onChange={(e) => handleCheckboxChange(row.index, e.target.checked)} 
                            defaultChecked 
                        />
                    </label>
                ),
            },
            {
                id: 'actions',
                header: '관리',
                Cell: ({ row }) => {
                    const { actions } = row.original.actions;
                    const isNewRow = newRowIds.includes((row.original as ManageDataWithId).id);

                    return (
                        <>
                            {actions ? (
                                <Box className="flex gap-1">
                                    <Button className="btn btn-success h-auto text-nowrap px-3 py-1 text-[8px]" onClick={() => setOpenCalssify(true)}>
                                        분류설정
                                    </Button>
                                    <Button onClick={loadKeywordLinks} className="btn btn-secondary h-auto text-nowrap px-3 py-1 text-[8px]">
                                        로드맵 전략맵 키워드 연결
                                    </Button>
                                    <Button className="btn btn-danger h-auto text-nowrap px-3 py-1 text-[8px]">분야삭제</Button>
                                </Box>
                            ) : (
                                <Box className="flex justify-center gap-1">
                                    <Button className="btn btn-primary h-auto px-3 py-1 text-[8px]">확인</Button>
                                    {isNewRow && (
                                        <Button className="btn btn-dark h-auto px-3 py-1 text-[8px]" onClick={() => handleDeleteRow((row.original as ManageDataWithId).id)}>
                                            취소
                                        </Button>
                                    )}
                                </Box>
                            )}
                        </>
                    );
                },
                enableSorting: false,
                enableFiltering: false,
            },
        ],
        [data]
    );

    const fetchViewModels = async () => {
        const response = await getViewModels({upCodeId: 151});
        setViewModels(response)
    }

    useEffect(() => {
        fetchViewModels();
    }, []);

    // const handleUpdateViewModel = async () => {
    //     const request = {
    //         activeFlag1: 'Y',
    //         activeFlag2: 'Y',
    //         activeFlag3: 'Y'
    //     }
    //     const response = await updateViewModel(request);
    //     });
    //     console.log('response', response)
    // }






    return (
        <>
            {!showRoadMap && !changeFile && !modifierData && (
                <div className="pt-5">
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-lg font-semibold">데이터 목록</h2>
                        <button className="btn btn-success" onClick={() => setModifierData(true)}>
                            데이터 수정
                        </button>
                    </div>
                    <div className="relative w-full overflow-x-auto">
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
                                        data.splice((hoveredRow as MRT_Row<ManageData>).index, 0, data.splice(draggingRow.index, 1)[0]);
                                        setData([...data]);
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
                        />
                    </div>
                    <div className="my-4">
                        <button className="btn btn-success" onClick={handleAddRow}>
                            분야 추가
                        </button>
                    </div>
                    <br />
                    <h2 className="mb-4 text-lg font-semibold">데이터 시각화 형태</h2>
                    <div className="w-full">
                        <div className="w-full border-collapse">
                            <div className="grid grid-cols-4 border-b">
                                <div className="flex items-center justify-center border-l border-r border-t p-4">구조모델 형태</div>

                                {viewModels.map((model) => (
                                    <div className="flex flex-col items-center justify-center gap-2 border-r border-t p-4">
                                        {model.name}
                                        <div className="mb-4">
                                            <Image src="/assets/images/block1.png" alt="Block Model" width={24} height={24} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            
                            <div className="grid grid-cols-4 border-b">
                                <div className="border-l border-r p-4">
                                    <div className="flex flex-col items-center justify-center">출력여부</div>
                                </div>

                                {viewModels.map((model) => (
                                    <div key={model.codeId} className="flex flex-col items-center border-r p-4">
                                        <div className="flex items-center gap-4">
                                            <label className="inline-flex items-center">
                                                <input 
                                                    type="radio" 
                                                    name={`block-${model.codeId}`}
                                                    className="form-radio text-blue-600"
                                                    checked={model.flag === 'Y'}
                                                    onChange={() => setViewModels(prevViewModels =>
                                                        prevViewModels.map(vm => 
                                                            vm.codeId === model.codeId ? { ...vm, flag: 'Y' } : vm
                                                        )
                                                    )}
                                                />
                                                <span className="ml-2">출력</span>
                                            </label>
                                            <label className="inline-flex items-center">
                                                <input 
                                                    type="radio"
                                                    name={`block-${model.codeId}`}
                                                    className="form-radio text-blue-600"
                                                    checked={model.flag === 'N'}
                                                    onChange={() => setViewModels(prevViewModels =>
                                                        prevViewModels.map(vm => 
                                                            vm.codeId === model.codeId ? { ...vm, flag: 'N' } : vm
                                                        )
                                                    )}
                                                />
                                                <span className="ml-2">미출력</span>
                                            </label>
                                        </div>
                                    </div>
                                ))}


                            </div>
                        </div>

                        <div className="mt-6 flex justify-center">
                            <button className="btn btn-primary px-12" onClick={handleUpdateViewModel}>적용</button>
                        </div>

                    </div>{' '}
                </div>
            )}{' '}
            {showRoadMap && (
                <div>
                    <div className="table-responsive mb-5">
                        <h1 className="my-6 text-lg font-bold">로드맵 전략맵 키워드 연결 관리</h1>
                        <div className="mb-6 flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                            {/* Dropdown */}
                            <div className="dropdown w-full sm:w-auto">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">분야</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]">
                                        {['로드맵/전략맵', '활용맵'].map((option, index) => (
                                            <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={checkboxes[option]}
                                                            onChange={() => handleCheckboxChangeDropdown(option)}
                                                            className="form-checkbox"
                                                            defaultValue={option}
                                                        />
                                                        <span>{option}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>
                            <div className="dropdown w-full sm:w-auto">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">종류</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]">
                                        {['로드맵/전략맵', '활용맵'].map((option, index) => (
                                            <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={checkboxes[option]}
                                                            onChange={() => handleCheckboxChangeDropdown(option)}
                                                            className="form-checkbox"
                                                            defaultValue={option}
                                                        />
                                                        <span>{option}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>
                            <div className="dropdown w-full sm:w-auto">
                                <Dropdown
                                    placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                    btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                    button={
                                        <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                            <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">구분</span>
                                            <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                        </div>
                                    }
                                >
                                    <ul className="!min-w-[140px]">
                                        {['로드맵/전략맵', '활용맵'].map((option, index) => (
                                            <li key={index} className="flex flex-col text-nowrap" onClick={(e) => e.stopPropagation()}>
                                                <div className="flex items-center px-4 py-1">
                                                    <label className="mb-0 cursor-pointer">
                                                        <input
                                                            type="checkbox"
                                                            checked={checkboxes[option]}
                                                            onChange={() => handleCheckboxChangeDropdown(option)}
                                                            className="form-checkbox"
                                                            defaultValue={option}
                                                        />
                                                        <span>{option}</span>
                                                    </label>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </Dropdown>
                            </div>
                            <div className="w-full">
                                <div className="flex">
                                    <input
                                        type="text"
                                        className="form-input ltr:rounded-r-none rtl:rounded-l-none"
                                        placeholder="검색어 입력"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />

                                    <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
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
                                    <th className="text-center">종류</th>
                                    <th className="text-center">버전</th>
                                    <th className="text-center">전략 검색기준 페이지</th>
                                    <th className="text-center">표준화 대상 기술명</th>
                                    <th className="max-w-[140px] text-center">중점 표준화 항목명</th>
                                </tr>
                            </thead>
                            <tbody>
                                {keywordData.map((data, index) => (
                                    <tr
                                        key={`${data.keywordLinkId}-${index}`}
                                        onClick={(e) => handleCellClick(e, data)}
                                        className="cursor-pointer hover:bg-gray-100"
                                    >
                                        <td className="whitespace-nowrap text-center" onClick={(e) => e.stopPropagation()}>
                                            <input
                                                type="checkbox"
                                                className="form-checkbox"
                                                checked={selectedRows.has(data.keywordLinkId)}
                                                onChange={() => handleSelectRow(data.keywordLinkId)}
                                            />
                                        </td>
                                        <td className="whitespace-nowrap text-center">
                                            {data.keywordLinkId}
                                        </td>
                                        <td className="whitespace-nowrap text-center">{data.techField}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.subCode}</td>
                                        <td className="whitespace-nowrap text-center">{data.version}</td>
                                        <td className="whitespace-nowrap text-center">
                                            {data.startPage ? `${data.startPage}-${data.endPage}` : ''}
                                        </td>
                                        <td className="whitespace-nowrap text-center">{data.targetTechName}</td>
                                        <td className="group relative text-center">
                                            <div className="max-w-[200px] truncate whitespace-nowrap">
                                                {data.itemName}
                                            </div>
                                            {data.itemName && data.itemName.length > 30 && (
                                                <div className="invisible absolute left-0 z-50 w-auto min-w-[200px] whitespace-normal rounded bg-black p-2 text-white opacity-0 group-hover:visible group-hover:opacity-100">
                                                    {data.itemName}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="relative mt-4 flex justify-end">
                        <div className="absolute left-1/2 -translate-x-1/2 transform">
                            <div className="flex items-center gap-1">
                                <button className="border border-[#ddd] px-3 py-1.5 text-gray-500 hover:bg-gray-100" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                                    ＜
                                </button>
                                {getPageNumbers().map((number: number) => (
                                    <button
                                        key={number}
                                        className={`px-3 py-1.5 ${currentPage === number ? 'border border-[#3B82F6] bg-[#3B82F6] text-white' : 'border border-[#ddd] text-gray-500 hover:bg-gray-100'}`}
                                        onClick={() => handlePageChange(number)}
                                    >
                                        {number}
                                    </button>
                                ))}
                                <button
                                    className="border border-[#ddd] px-3 py-1.5 text-gray-500 hover:bg-gray-100"
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                >
                                    ＞
                                </button>
                            </div>
                        </div>

                        <div className="mt-8 flex gap-2">
                            <button type="button" className="btn btn-primary mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3" onClick={() => openAddDialog()}>
                                등록
                            </button>
                            <button
                                onClick={handleDelete}
                                type="button"
                                className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3"
                                disabled={selectedRows.size === 0}
                            >
                                삭제
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {changeFile && <ChangeFile onBack={handleBackCurrent} modelId={modelId} setData={setData}/>}
            {modifierData && <ModifierData onBack={handleBackCurrent} />}
            <RoadmapDialog
                showDialog={showDialog}
                setShowDialog={setShowDialog}
                isEdit={isEdit}
                selectedRow={selectedRow}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                standardItems={standardItems}
                setStandardItems={setStandardItems}
                addStandardItem={addStandardItem}
                removeStandardItem={removeStandardItem}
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
            <ClassifyDialog openCalssify={openCalssify} setOpenCalssify={setOpenCalssify} />
            <TableAIUpdate showTaleAI={showTaleAI} setShowTaleAI={setShowTaleAI} />
        </>
    );
};

export default ComponentsTab2;
