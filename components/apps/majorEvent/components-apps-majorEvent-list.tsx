'use client';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import { useApiPortals } from '@/services/portals';
import { IRootState } from '@/store';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleRequest, UpdateStdScheduleSiteRequest } from '@/types/parameters';
import { StdSchedule, StdScheduleResponse, StdScheduleSite, StdScheduleSiteResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import sortBy from 'lodash/sortBy';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const rowData = [
    { turn: 1, sitename: '표준화위원회', status: 'O' },
    { turn: 2, sitename: '사업참가자', status: 'O' },
    { turn: 3, sitename: 'ICT 표준화 포럼', status: 'O' },
    { turn: 4, sitename: 'ICT 자료시스템', status: 'O' },
    { turn: 5, sitename: '국제표준전문가', status: 'O' },
    { turn: 6, sitename: 'ISO/IEC/JTC1', status: 'O' },
    { turn: 7, sitename: '3GPP', status: 'X' },
    { turn: 8, sitename: '용어사전', status: 'O' },
];
const rowData2 = [
    { turn: 1, sitename: '행사1', displayPeriod: '2024.10.10 - 2024.10.11', status: 'O' },
    { turn: 2, sitename: '사이트 2', displayPeriod: '2024.10.11', status: 'O' },
    { turn: 3, sitename: '사이트 3', displayPeriod: '2024.10.12', status: 'O' },
    { turn: 4, sitename: '사이트 4', displayPeriod: '2024.10.12 - 2024.10.13', status: 'O' },
    { turn: 5, sitename: '사이트 5', displayPeriod: '2024.10.13', status: 'O' },
    { turn: 6, sitename: '사이트 6', displayPeriod: '2024.10.13 - 2024.10.14', status: 'X' },
    { turn: 7, sitename: '사이트 7', displayPeriod: '2024.10.14', status: 'O' },
    { turn: 8, sitename: '사이트 8', displayPeriod: '2024.10.15', status: 'O' },
    { turn: 9, sitename: '사이트 9', displayPeriod: '2024.10.16', status: 'O' },
    { turn: 10, sitename: '사이트 10', displayPeriod: '2024.10.16', status: 'O' },
];

type RowData = {
    turn: number;
    sitename: string;
    status: string;
};

type RowData2 = {
    turn: number;
    sitename: string;
    displayPeriod: string;
    status: string;
};

const MajorEventListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    const [initialRecords, setInitialRecords] = useState(sortBy(rowData, 'id'));
    const [recordsData, setRecordsData] = useState(initialRecords);
    const [initialRecords2, setInitialRecords2] = useState(sortBy(rowData2, 'id'));
    const [recordsData2, setRecordsData2] = useState(initialRecords2);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [selectedTitle, setSelectedTitle] = useState<string>('');
    const [selectedRow, setSelectedRow] = useState<RowData2 | null>(null);
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);

    const [stdScheduleSites, setStdScheduleSites] = useState<StdScheduleSite[]>([]);
    const [stdSchedules, setStdSchedules] = useState<StdSchedule[]>([]);
    const [stdSchedule, setStdSchedule] = useState<StdScheduleResponse>();
    const { postGetStdScheduleSites, postGetStdScheduleSite, postUpdateStdScheduleSite, postGetStdSchedules, postGetStdSchedule, postUpdateStdSchedule } = useApiPortals();

    const [search, setSearch] = useState('');
    const [sortStatus, setSortStatus] = useState<DataTableSortStatus>({
        columnAccessor: 'id',
        direction: 'asc',
    });

    const [formData, setFormData] = useState<StdScheduleSiteResponse>();

    const fetchStdScheduleSites = async () => {
        try {
            const data = await postGetStdScheduleSites();
            setStdScheduleSites(data);
        } catch (err) {
            console.log({ err });
        }
    };

    useEffect(() => {
        fetchStdScheduleSites();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        const from = (page - 1) * pageSize;
        const to = from + pageSize;
        setRecordsData([...initialRecords.slice(from, to)]);
        setRecordsData2([...initialRecords2.slice(from, to)]);
    }, [page, pageSize, initialRecords, initialRecords2]);

    useEffect(() => {
        setInitialRecords2(() => {
            return rowData2.filter((item) => {
                return item.sitename.toString().includes(search.toLowerCase()) || item.status.toString().includes(search.toLowerCase());
            });
        });
    }, [search]);

    useEffect(() => {
        const data = sortBy(initialRecords, sortStatus.columnAccessor);
        setInitialRecords(sortStatus.direction === 'desc' ? data.reverse() : data);
        const data2 = sortBy(initialRecords2, sortStatus.columnAccessor);
        setInitialRecords2(sortStatus.direction === 'desc' ? data2.reverse() : data2);
        setPage(1);
    }, [sortStatus]);

    const handleChange = (e: { target: { name: any; value: any } }) => {
        // const { name, value } = e.target;
        // setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const openDetailFlag = async (showFlagId: number) => {
        setModal3(true);
        try {
            const data = await postGetStdScheduleSite({ showFlagId });
            setFormData(data);
            // setModal3(false);
        } catch (err) {
            console.log({ err });
        }
    };

    const handleUpdateFlag = async (showFlagId: number) => {
        setModal3(true);
        try {
            const requestData: UpdateStdScheduleSiteRequest = {
                reqDTO: {
                    showFlagId,
                    showFlag: 'N',
                },
                userDetails: {
                    accountNonLocked: true,
                    accountNonExpired: true,
                    credentialsNonExpired: true,
                    userRole: 'ADMIN',
                    authorities: [{ authority: 'ROLE_ADMIN' }],
                    username: 'admin_user',
                    password: 'secure_password',
                    enabled: true,
                },
            };

            try {
                const response = await postUpdateStdScheduleSite(requestData);
                console.log('Schedule site updated successfully:', response);
            } catch (error) {
                console.error('Error updating schedule site:', error);
            }
            setModal3(false);
        } catch (err) {
            console.log({ err });
        }
    };

    const handleOpenSiteCode = async (siteCodeId: number) => {
        setModal2(true);
        const requestData: StdSchedulesRequest = {
            siteCodeId,
            searchType: 'title',
            keyword: '행사1',
        };

        try {
            const response = await postGetStdSchedules(requestData);
            setStdSchedules(response.content);
            // setModal2(false);
            console.log('Fetched Standard Schedules:', response.content);
            console.log('Pagination Info:', response.pageable);
        } catch (error) {
            console.error('Error fetching standard schedules:', error);
        }
    };

    const handleOpenDetailSchedule = async (stdScheduleId: number) => {
        setModal1(true);
        setModal2(false);
        const requestData: StdScheduleRequest = {
            stdScheduleId,
        };

        try {
            const response = await postGetStdSchedule(requestData);
            console.log('Fetched Standard Schedule:', response);
            setStdSchedule(response);
            // setModal1(false);
            // setModal2(true);
        } catch (error) {
            console.error('Error fetching standard schedule:', error);
        }
    };

    const updateStdSchedule = async (stdScheduleId: number) => {
        setModal1(true);
        setModal2(false);
        const requestData: UpdateStdScheduleRequest = {
            reqDTO: {
                stdScheduleId,
                potShowFlag: 'N',
            },
            userDetails: {
                accountNonLocked: true,
                accountNonExpired: true,
                credentialsNonExpired: true,
                userRole: 'ADMIN',
                authorities: [{ authority: 'ROLE_ADMIN' }],
                username: 'admin_user',
                password: 'secure_password',
                enabled: true,
            },
        };

        try {
            const response = await postUpdateStdSchedule(requestData);
            // setModal1(false);
            // setModal2(true);
            console.log('Standard Schedule updated successfully:', response);
        } catch (error) {
            console.error('Error updating standard schedule:', error);
        }
    };

    return (
        <div className="panel mt-6">
            <div className="detail-table">
                <DataTable<StdScheduleSite>
                    className="table-hover whitespace-nowrap"
                    records={stdScheduleSites}
                    columns={[
                        {
                            accessor: 'siteCodeId',
                            title: '순번',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'siteNameEng',
                            title: '사이트명',
                            sortable: true,
                            render: (record) => (
                                <div className="flex justify-center">
                                    <button onClick={() => handleOpenSiteCode(record.siteCodeId)} className="w-full text-left text-blue-500 underline">
                                        {(record as StdScheduleSite).siteNameEng}
                                    </button>
                                </div>
                            ),
                        },
                        {
                            accessor: 'showFlag',
                            title: '표출여부',
                            sortable: true,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'details',
                            title: '상세',
                            render: (record: StdScheduleSite) => (
                                <button onClick={() => openDetailFlag(parseInt(record.showFlagId))} type="button" className="btn btn-success">
                                    상세
                                </button>
                            ),
                        },
                    ]}
                    highlightOnHover
                    minHeight={200}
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
                                        {formData && (
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">사이트명</div>
                                                    <div className="col-span-4 border-r border-t bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="sitename"
                                                            value={formData.siteNameEng}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                    <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                        <label className="ml-2 mr-4">
                                                            <input type="radio" name="status" value="O" checked={formData.showFlag === 'N'} onChange={handleChange} />
                                                            표출함
                                                        </label>
                                                        <label>
                                                            <input type="radio" name="status" value="X" checked={formData.showFlag === 'Y'} onChange={handleChange} /> 표출안함
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => handleUpdateFlag(formData.showFlagId)}>
                                                        수정
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modal2} as={Fragment}>
                    <Dialog as="div" open={modal2} onClose={() => setModal2(false)}>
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
                                        <div className="datatables">
                                            <button onClick={() => setModal2(false)} type="button" className="btn btn-primary">
                                                <IconArrowBackward /> 이전으로
                                            </button>
                                            <h2 className="mb-8 text-2xl font-bold">{selectedTitle}</h2>
                                            <div className="mb-4 w-full">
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
                                            <DataTable<StdSchedule>
                                                className="table-hover whitespace-nowrap"
                                                records={stdSchedules}
                                                columns={[
                                                    {
                                                        accessor: 'siteCodeId',
                                                        title: '순번',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'siteNameEng',
                                                        title: '사이트명',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'title',
                                                        title: '표출기간',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'potShowFlag',
                                                        title: '표출여부',
                                                        sortable: true,
                                                        textAlign: 'center',
                                                        render: (record) => <span className="font-bold">{record.potShowFlag}</span>,
                                                    },
                                                    {
                                                        accessor: 'details',
                                                        title: '상세',
                                                        render: (record: StdSchedule) => (
                                                            <button onClick={() => handleOpenDetailSchedule(record.stdScheduleId)} type="button" className="btn btn-success">
                                                                상세
                                                            </button>
                                                        ),
                                                    },
                                                ]}
                                                highlightOnHover
                                                minHeight={200}
                                            />
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <Transition appear show={modal1} as={Fragment}>
                    <Dialog as="div" open={modal1} onClose={() => setModal1(false)}>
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
                                        {stdSchedule && (
                                            <div>
                                                <div className="grid grid-cols-5 gap-px bg-gray-200">
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사명</div>
                                                    <div className="col-span-4 border-t bg-white p-2 ps-4">{stdSchedule.siteNameEng}</div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">구분</div>
                                                    <div className="col-span-4 bg-white p-2">
                                                        <input
                                                            type="text"
                                                            name="category"
                                                            value={stdSchedule.relatedOrg}
                                                            readOnly
                                                            className="h-8 w-full border-none bg-transparent p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                    <div className="col-span-4 flex items-center bg-white p-2 ">
                                                        <label className="ml-2 mr-4">
                                                            <input type="radio" name="status" value="O" checked={stdSchedule.potShowFlag === 'N'} onChange={handleChange} />
                                                            표출함
                                                        </label>
                                                        <label>
                                                            <input type="radio" name="status" value="X" checked={stdSchedule.potShowFlag === 'Y'} onChange={handleChange} /> 표출안함
                                                        </label>
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사기간</div>
                                                    <div className="col-span-4 bg-white p-2 ps-4">{stdSchedule.summary}</div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사내용</div>
                                                    <div className="col-span-4 h-48 border-b bg-white p-2 ps-4">행사내용 단순 표출</div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end`}>
                                                    <button
                                                        type="button"
                                                        className="btn btn-outline-dark gap-2"
                                                        onClick={() => {
                                                            setModal1(false);
                                                            setModal2(true);
                                                        }}
                                                    >
                                                        목록
                                                    </button>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => updateStdSchedule(stdSchedule.stdScheduleId)}>
                                                        수정
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
            </div>
        </div>
    );
};

export default MajorEventListTable;
