'use client';

import Dropdown from '@/components/dropdown';
import IconCaretDown from '@/components/icon/icon-caret-down';
import IconPlus from '@/components/icon/icon-plus';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { GetIpsItem } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

type RowData = {
    ipId: number;
    turn: number;
    name: string;
    ip: string;
    status: boolean;
};

const IPblockManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    // show/hide
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    // const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetIpsItem[]>([]);
    const [selectedRow, setSelectedRow] = useState<RowData | null>(null);
    const [isEdit, setIsEdit] = useState(false);
    const [isAllowed, setIsAllowed] = useState<boolean>(true);
    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [hideCols, setHideCols] = useState<any>(['age', 'dob', 'isActive']);
    const [modal3, setModal3] = useState(false);
    const [permitFlag, setPermitFlag] = useState<'Y' | 'N'>('Y');
    const [idIPs, setIdIPs] = useState<number>(0);

    const { postGetIps, postGetIp, postUpdateIpInfo, postCreateIpInfo } = useApiPortals();

    const fetchIpData = async (permitFlag: string) => {
        try {
            const response = await postGetIps({
                searchType: 'ip_addr',
                keyword: '',
                permitFlag: permitFlag,
            });
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handlePermitFlagClick = (isAllowed: boolean) => {
        setIsAllowed(isAllowed);
        setPermitFlag(isAllowed ? 'Y' : 'N');
    };

    const handleApplyClick = () => {
        fetchIpData(permitFlag);
    };

    useEffect(() => {
        handleApplyClick();
    }, []);

    //////
    const showHideColumns = (col: any, value: any) => {
        if (hideCols.includes(col)) {
            setHideCols((col: any) => hideCols.filter((d: any) => d !== col));
        } else {
            setHideCols([...hideCols, col]);
        }
    };

    const [formData, setFormData] = useState({
        ip: '',
        name: '',
        status: '',
    });

    const handleRowClick = async (ipId: number) => {
        try {
            const response = await postGetIp({
                ipId: ipId,
            });

            setFormData({
                ip: response.ipAddr,
                name: response.name,
                status: response.permitFlag,
            });

            setModal3(true);
            setIsEdit(true);
            setIdIPs(ipId);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleUpdateClick = async () => {
        try {
            const response = await postUpdateIpInfo({
                ipId: idIPs,
                name: formData.name,
                ipAddr: formData.ip,
                permitFlag: formData.status,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleOpen = () => {
        setModal3(true);
        setIsEdit(false);
        setFormData({
            ip: '',
            name: '',
            status: 'Y',
        });
    };

    const handleCreateClick = async () => {
        try {
            const response = await postCreateIpInfo({
                name: formData.name,
                ipAddr: formData.ip,
                permitFlag: formData.status,
            });

            if (response) {
                fetchIpData(permitFlag);
                setModal3(false);
            }
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const cols = [
        { accessor: 'turn', title: '순번' },
        { accessor: 'name', title: '관리용 이름' },
        { accessor: 'ip', title: 'IP주소' },
        { accessor: 'status', title: '허용/차단 여부' },
    ];

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    // useEffect(() => {
    //     const from = (page - 1) * pageSize;
    //     const to = from + pageSize;
    //     setRecordsData([...initialRecords.slice(from, to)]);
    // }, [page, pageSize, initialRecords]);

    // useEffect(() => {
    //     setInitialRecords(() => {
    //         return rowData.filter((item) => {
    //             return (
    //                 item.turn.toString().includes(search.toLowerCase()) ||
    //                 item.name.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.ip.toLowerCase().includes(search.toLowerCase()) ||
    //                 item.status.toLowerCase().includes(search.toLowerCase())
    //             );
    //         });
    //     });
    // }, [search]);

    // useEffect(() => {
    //     const data = sortBy(initialRecords, sortStatus.columnAccessor);
    //     setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
    //     setPage(1);
    // }, [sortStatus]);

    // const handleButtonClick = (isAllowed: boolean) => {
    //     setIsAllowed(isAllowed);
    // };

    return (
        <div className="panel mt-6">
            <>
                <div className="mb-5 flex flex-col gap-5 md:flex-row md:items-center">
                    <div className="flex w-full items-center gap-2 ltr:ml-auto rtl:mr-auto">
                        {/* Dropdown */}
                        <div className="dropdown">
                            <Dropdown
                                placement={`${isRtl ? 'bottom-end' : 'bottom-start'}`}
                                btnClassName="flex items-center justify-between border font-semibold border-white-light dark:border-[#253b5c] rounded-md w-full sm:w-[150px] h-10 px-2 sm:px-4 text-sm text-gray-700 bg-gray-100 dark:bg-[#1b2e4b] dark:text-white-dark"
                                button={
                                    <div className="flex w-full items-center justify-center gap-2 sm:gap-4">
                                        <span className="text-nowrap text-xs sm:text-sm ltr:mr-2 rtl:ml-2">타이틀</span>
                                        <IconCaretDown className="h-4 w-4 sm:h-5 sm:w-5" />
                                    </div>
                                }
                            >
                                <ul className="!min-w-[140px]">
                                    {cols.map((col, i) => (
                                        <li
                                            key={i}
                                            className="flex flex-col"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                            }}
                                        >
                                            <div className="flex items-center px-4 py-1">
                                                <label className="mb-0 cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={!hideCols.includes(col.accessor)}
                                                        className="form-checkbox"
                                                        defaultValue={col.accessor}
                                                        onChange={(event) => {
                                                            setHideCols(event.target.value);
                                                            showHideColumns(col.accessor, event.target.checked);
                                                        }}
                                                    />
                                                    <span>{col.title}</span>
                                                </label>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Dropdown>
                        </div>

                        <div className="w-full">
                            <div className="flex">
                                <input type="text" className="form-input ltr:rounded-r-none rtl:rounded-l-none" placeholder="검색어 입력" value={search} onChange={(e) => setSearch(e.target.value)} />

                                <button type="button" className="btn btn-outline-primary text-nowrap bg-blue-500 text-white ltr:rounded-l-none rtl:rounded-r-none">
                                    검색
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mb-4 flex flex-col items-center space-y-2 rounded-md border-2 border-gray-300 p-2 sm:flex-row sm:space-y-0">
                    <span className="px-2 text-sm text-gray-600 sm:px-6 sm:text-base">허용/차단여부</span>
                    <div className="flex space-x-2 sm:space-x-4">
                        <button onClick={() => handlePermitFlagClick(true)} className={`btn btn-outline shadow-none ${isAllowed === true ? 'bg-blue-500 text-white' : ''}`}>
                            허용
                        </button>
                        <button onClick={() => handlePermitFlagClick(false)} className={`btn btn-outline shadow-none ${isAllowed === false ? 'bg-blue-500 text-white' : ''}`}>
                            차단
                        </button>
                    </div>
                    <div className="flex-grow"></div>
                    <button className="btn btn-primary" onClick={handleApplyClick}>
                        적용
                    </button>
                </div>

                <div className="mb-4 flex items-center justify-end gap-2">
                    <button className="btn btn-primary gap-2" onClick={handleOpen}>
                        <IconPlus />
                        등록
                    </button>
                </div>
                <div className="datatables">
                    <DataTable
                        className="table-hover whitespace-nowrap"
                        records={recordsData as any[]}
                        columns={[
                            {
                                accessor: 'ipId',
                                title: '순번',
                                sortable: true,
                                hidden: hideCols.includes('ipId'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'name',
                                title: '관리용 이름',
                                sortable: true,
                                hidden: hideCols.includes('name'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'ipAddr',
                                title: 'IP주소',
                                sortable: true,
                                hidden: hideCols.includes('modificipationDate'),
                                textAlign: 'center',
                            },
                            {
                                accessor: 'permitFlag',
                                title: '허용/차단 여부',
                                sortable: true,
                                hidden: hideCols.includes('permitFlag'),
                                textAlign: 'center',
                                render: ({ permitFlag }: any) => (permitFlag === 'Y' ? '허용' : permitFlag === 'N' ? '차단' : ''),
                            },
                            {
                                accessor: 'edit',
                                title: '수정',
                                sortable: true,
                                textAlign: 'center',
                                render: ({ ipId }: any) => (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => {
                                                handleRowClick(ipId);
                                            }}
                                            type="button"
                                            className="btn btn-success"
                                        >
                                            수정
                                        </button>
                                    </div>
                                ),
                            },
                        ]}
                        highlightOnHover
                        totalRecords={totalRecords}
                        recordsPerPage={pageSize}
                        page={page}
                        onPageChange={(p) => setPage(p)}
                        onRecordsPerPageChange={setPageSize}
                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                        sortStatus={sortStatus}
                        onSortStatusChange={setSortStatus}
                        minHeight={200}
                        withTableBorder={true}
                    />
                    <Transition appear show={modal3} as={Fragment}>
                        <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0"
                                enterTo="opacity-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100"
                                leaveTo="opacity-0"
                            >
                                <div className="fixed inset-0" />
                            </Transition.Child>
                            <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                                <div className="flex min-h-screen items-center justify-center px-4">
                                    <Transition.Child
                                        as={Fragment}
                                        enter="ease-out duration-300"
                                        enterFrom="opacity-0 scale-95"
                                        enterTo="opacity-100 scale-100"
                                        leave="ease-in duration-200"
                                        leaveFrom="opacity-100 scale-100"
                                        leaveTo="opacity-0 scale-95"
                                    >
                                        <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-8 text-black dark:text-white-dark">
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">관리용 이름</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="name"
                                                            value={formData.name}
                                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            placeholder="기존 관리용 이름"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">IP주소</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="ip"
                                                            value={formData.ip}
                                                            onChange={(e) => setFormData({ ...formData, ip: e.target.value })}
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                            placeholder="IP 주소"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">허용/차단 여부</div>
                                                    <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                        <label className="ml-2 mr-4">
                                                            <input type="radio" name="status" value="Y" checked={formData.status === 'Y'} onChange={() => setFormData({ ...formData, status: 'Y' })} />
                                                            허용
                                                        </label>
                                                        <label>
                                                            <input type="radio" name="status" value="N" checked={formData.status === 'N'} onChange={() => setFormData({ ...formData, status: 'N' })} />
                                                            차단
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={isEdit ? handleUpdateClick : handleCreateClick}>
                                                        {isEdit ? '수정' : '등록'}
                                                    </button>
                                                </div>
                                            </div>
                                        </Dialog.Panel>
                                    </Transition.Child>
                                </div>
                            </div>
                        </Dialog>
                    </Transition>
                </div>
            </>
        </div>
    );
};

export default IPblockManagerListTable;
