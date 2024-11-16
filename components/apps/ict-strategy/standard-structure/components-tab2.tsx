import { Button } from '@headlessui/react';
import { Box } from '@mantine/core';
import { MantineReactTable, MRT_ColumnDef, MRT_Row } from 'mantine-react-table';
import { useMemo, useState } from 'react';
import ClassifyDialog from '../children-tab2/classify-dialog';
import DetailedDialog from '../children-tab2/detailed-dialog';
import RoadmapDialog from '../children-tab2/roadmap-dialog';
import TableAIUpdate from '../children-tab2/table-AI-update';
import { data as initData, ManageData, tableData, TableDataType } from './makeDataTab2';
import RoadmapTable from './components-tab2/roadmap-table';
import ChangeFile from './components-tab2/change-file';
import ModifierData from './components-tab2/modifier-data';

const ComponentsTab2 = () => {
    const [showRoadMap, setShowRoadMap] = useState(false);
    const [showDialog, setShowDialog] = useState(false);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const itemsPerPage = 10;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = tableData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(tableData.length / itemsPerPage);
    const [data, setData] = useState(() => initData);
    const [changeFile, setChangeFile] = useState<boolean>(false);
    const [modifierData, setModifierData] = useState<boolean>(false);
    const [isEdit, setIsEdit] = useState(false);
    const [openCalssify, setOpenCalssify] = useState(false);
    const [showTaleAI, setShowTaleAI] = useState(false);
    const [selectedRow, setSelectedRow] = useState<TableDataType | null>(null);
    const [showDetailed, setShowDetailed] = useState(false);
    const [standardItems, setStandardItems] = useState([{ id: 1, title: '예시 중점 항목 1', pageStart: '21', pageEnd: '31' }]);
    const [selectedType, setSelectedType] = useState('');

    const labelStyle = 'w-32 text-right font-medium whitespace-nowrap';
    const handleCellClick = (e: React.MouseEvent<HTMLTableDataCellElement>, data: TableDataType) => {
        e.preventDefault();
        if (data.type === '로드맵') {
            setSelectedRow(data);
            setIsEdit(true);
            setShowDialog(true);
        } else if (data.type === '전략맵') {
            setSelectedRow(data);
            setIsEdit(true);
            setShowDetailed(true);
        }
    };

    const handleCheckboxChange = (index: number, checked: boolean) => {
        const newData = [...data];
        newData[index].display = checked;
        setData(newData);
    };

    const handleAddRow = () => {
        const newRow = {
            field: '',
            dataName: '',
            registerDate: 'Unknown',
            icon: '',
            color: '',
            display: true,
            actions: false,
        };
        setData((prevData: any) => [...prevData, newRow]);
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

    const columns = useMemo<MRT_ColumnDef<ManageData>[]>(
        () => [
            {
                accessorKey: 'number',
                header: '순서',
                Cell: ({ row }) => row.index + 1,
                size: 50,
            },
            {
                accessorKey: 'field',
                header: '분야',
                size: 100,
                Cell: ({ cell, row, column }) => (
                    <input
                        type="text"
                        value={(cell.getValue() as string) || ''}
                        readOnly={cell.getValue() ? true : false}
                        disabled={cell.getValue() ? true : false}
                        placeholder="분야명 입력"
                        onChange={(e) => handleCellChange(row.index, column.id as keyof ManageData, e.target.value)}
                        className="w-full rounded border px-2 py-1"
                    />
                ),
            },
            {
                accessorKey: 'dataName',
                header: '데이터',
                Cell: ({ cell, row }) => {
                    return (
                        <>
                            {cell.getValue() ? (
                                <div className="flex w-full items-center justify-between">
                                    <p className="">{row.original.dataName}</p>
                                    <Box className="flex gap-1">
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => setChangeFile(true)}>
                                            파일변경
                                        </Button>
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]">다운로드</Button>
                                        <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => setShowTaleAI(true)}>
                                            AI업데이트
                                        </Button>
                                    </Box>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        placeholder="선택한 파일 없음"
                                        onChange={(e) => handleFileUpload(row.index, e.target.files?.[0])}
                                        className="block w-48 rounded border px-2 py-1"
                                    />
                                    <Button className="btn btn-primary h-auto px-3 py-1 text-[8px]">파일선택</Button>
                                </div>
                            )}
                        </>
                    );
                },
                size: 350,
            },
            {
                accessorKey: 'registerDate',
                header: '데이터 등록일',
            },
            {
                accessorKey: 'icon',
                header: '기술아이콘',
                Cell: ({ cell, row }) => {
                    return (
                        <>
                            {cell.getValue() ? (
                                <div className="flex w-full items-center justify-between gap-3">
                                    <p className="">{row.original.icon}</p>
                                    <Button className="btn btn-success h-auto min-w-8 px-3 py-1 text-[8px]">변경</Button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <input
                                        type="file"
                                        placeholder="선택한 파일 없음"
                                        onChange={(e) => handleFileUpload(row.index, e.target.files?.[0])}
                                        className="block w-24 rounded border px-2 py-1"
                                    />
                                    <Button className="btn btn-primary h-auto px-3 py-1 text-[8px]">파일선택</Button>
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
                Cell: ({ cell }) => {
                    return (
                        <>
                            {cell.getValue() ? (
                                <div className="flex w-full items-center justify-between gap-2">
                                    <p className="h-4 w-4 bg-red-600"></p>
                                    <Button className="btn btn-success h-auto min-w-8 px-3 py-1 text-[8px]">변경</Button>
                                </div>
                            ) : (
                                <div className="flex justify-center">
                                    <p className="h-4 w-4 bg-red-600"></p>
                                </div>
                            )}
                        </>
                    );
                },
                size: 60,
            },
            {
                accessorKey: 'display',
                header: '표시',
                Cell: ({ row }) => (
                    <label className="flex justify-center">
                        <input type="checkbox" className="form-checkbox" checked={row.original.display || false} onChange={(e) => handleCheckboxChange(row.index, e.target.checked)} defaultChecked />
                    </label>
                ),
            },
            {
                id: 'actions',
                header: '관리',
                Cell: ({ row }) => {
                    const { actions } = row.original;
                    return (
                        <>
                            {actions ? (
                                <Box className="flex gap-1">
                                    <Button className="btn btn-success h-auto px-3 py-1 text-[8px]" onClick={() => setOpenCalssify(true)}>
                                        분류설정
                                    </Button>
                                    <Button className="btn btn-secondary h-auto px-3 py-1 text-[8px]" onClick={() => setShowRoadMap(true)}>
                                        로드맵 전략맵 키워드 연결
                                    </Button>
                                    <Button className="btn btn-danger h-auto px-3 py-1 text-[8px]">분야삭제</Button>
                                </Box>
                            ) : (
                                <Box className="flex justify-center gap-1">
                                    <p>{row.original.actions}</p>
                                    <Button className="btn btn-primary h-auto px-3 py-1 text-[8px]">확인</Button>
                                    <Button className="btn btn-dark h-auto px-3 py-1 text-[8px]">취소</Button>
                                </Box>
                            )}
                        </>
                    );
                },
                // Optional: You can disable sorting and filtering for the actions column if needed
                enableSorting: false,
                enableFiltering: false,
            },
        ],
        [data]
    );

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
                            className: '[&_.mantine-TableHeadCell-Content]:justify-center [&_.mantine-TableHeadCell-Content]:items-center [&_.mantine-TableHeadCell-Content]:text-center',
                        }}
                    />
                    <div className="my-4">
                        <button className="btn btn-success" onClick={handleAddRow}>
                            데이터 수정
                        </button>
                    </div>
                    <br />
                    <h2 className="mb-4 text-lg font-semibold">데이터 시각화 형태</h2>
                    <img src="/assets/images/stategy-ict-table.png" alt="table-sample" className="-mx-2 w-full object-cover" />
                </div>
            )}{' '}
            {showRoadMap && (
                <div>
                    <div className="table-responsive mb-5">
                        <table>
                            <thead>
                                <tr>
                                    <th className="text-center">
                                        <input type="checkbox" className="form-checkbox" />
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
                                    <th className="text-center">중점 표준화 항목명</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((data) => (
                                    <tr key={data.id}>
                                        <td className="text-center">
                                            <input type="checkbox" className="form-checkbox" />
                                        </td>
                                        <td className="text-center">
                                            <div className="whitespace-nowrap">{data.no}</div>
                                        </td>
                                        <td className="text-center">{data.field}</td>
                                        <td className="text-center">{data.lv1}</td>
                                        <td className="text-center">{data.lv2}</td>
                                        <td className="text-center">{data.lv3}</td>
                                        <td className="text-center">{data.lv4}</td>
                                        <td className="text-center">{data.lv5}</td>
                                        <td className="text-center">{data.lv6}</td>
                                        <td className="cursor-pointer text-center hover:bg-gray-100" onClick={(e) => handleCellClick(e, data)}>
                                            {data.type}
                                        </td>
                                        <td className="text-center">{data.version}</td>
                                        <td className="text-center">{data.page}</td>
                                        <td className="text-center">{data.techName}</td>
                                        <td className="text-center">{data.focusItem}</td>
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
                            <button type="button" className="btn btn-outline-dark mb-4 sm:mb-0 sm:ltr:ml-3 sm:rtl:mr-3">
                                취소
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {changeFile && <ChangeFile onBack={handleBackCurrent} />}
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
