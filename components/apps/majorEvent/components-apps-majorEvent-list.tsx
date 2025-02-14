'use client';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import { useApiPortals } from '@/services/portals';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleRequest, UpdateStdScheduleSiteRequest } from '@/types/parameters';
import { StdSchedule, StdScheduleResponse, StdScheduleSite, StdScheduleSiteResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable, DataTableSortStatus } from 'mantine-datatable';
import { Fragment, use, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { Korean } from "flatpickr/dist/l10n/ko.js";

const defaultValue = {
    showFlagId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    showFlag: 'Y',
};

const defaultValueSchedule = {
    stdScheduleId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    relatedOrg: '',
    title: '',
    potShowFlag: '',
    startDate: '',
    endDate: '',
    summary: '',
};

const defaultFilters = {
    title: '',
}

// 필터에 검색어 입력만하고, 페이지 변경 시 문제가 생김 --> 고정 필터 추가
let fixedFilters = defaultFilters;

const MajorEventListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedTitle, setSelectedTitle] = useState<string>('');
    const [modal1, setModal1] = useState(false);
    const [modal2, setModal2] = useState(false);
    const [modal3, setModal3] = useState(false);
    const [siteCodeIdItem, setSiteCodeIdItem] = useState<number>(0);
    const [stdScheduleIdItem, setStdScheduleIdItem] = useState<number>(0);

    const [stdScheduleSites, setStdScheduleSites] = useState<StdScheduleSite[]>([]);
    const [stdSchedules, setStdSchedules] = useState<StdSchedule[]>([]);
    
    const { postGetStdScheduleSites, postGetStdScheduleSite, postUpdateStdScheduleSite, postGetStdSchedules, postGetStdSchedule, postUpdateStdSchedule } = useApiPortals();

    const [search, setSearch] = useState('');

    const [formData, setFormData] = useState<StdScheduleSiteResponse>(defaultValue);
    const [formDataSchedule, setFormDataSchedule] = useState<StdScheduleResponse>(defaultValueSchedule);

    const [resetfilters, setResetfilters] = useState(false);
    const [showFilters, setShowFilters] = useState(true);
    const [filters, setFilters] = useState(defaultFilters);

    const fetchStdScheduleSites = async () => {
        try {
            const data = await postGetStdScheduleSites();
            setStdScheduleSites(data);
        } catch (err) {
            console.log({ err });
        }
    };

    const handleDateChange = (value, field) => {
        setFormDataSchedule((prev) => ({
            ...prev,
            [field]: value,
        }));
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

    const handleUpdateFlag = async () => {
        setModal3(true);
        try {
            const requestData: UpdateStdScheduleSiteRequest = {
                showFlagId: formData.showFlagId,
                showFlag: formData.showFlag,
            };
    
            const response = await postUpdateStdScheduleSite(requestData);
            console.log('Schedule site updated successfully:', response);
    
            fetchStdScheduleSites();
    
            setModal3(false);
        } catch (error) {
            console.error('Error updating schedule site:', error);
        }
    };
    

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        setPage(1);
        setSearch(search);
        handleOpenSiteCode(siteCodeIdItem);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    // 필터 초기화
    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
    };

    const handleOpenSiteCode = async (siteCodeId: number) => {
        setSiteCodeIdItem(siteCodeId);
        setModal2(true);

        const requestData: StdSchedulesRequest = {
            siteCodeId: siteCodeId,
            searchType: 'title',
            keyword: fixedFilters.title || '',
        };

        try {
            const response = await postGetStdSchedules(requestData, page - 1, pageSize);
            setStdSchedules(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error fetching standard schedules:', error);
        }
    };

    useEffect(() => {
        fetchStdScheduleSites();
    }, []);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    useEffect(() => {
        if (siteCodeIdItem > 0) {
            handleOpenSiteCode(siteCodeIdItem);
        }
    }, [page]);
    
    useEffect(() => {
        if (resetfilters) {
            handleOpenSiteCode(siteCodeIdItem);
            setResetfilters(false);
        }
    }, [resetfilters]);
    

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

    const filterSchedules = (schedules, keyword) => {
        if (!keyword) return schedules;
        return schedules.filter((schedule) => schedule.title.toLowerCase().includes(keyword.toLowerCase()));
    };

    const handleOpenDetailSchedule = async (stdScheduleId: number) => {
        setModal1(true);
        setModal2(false);
        setStdScheduleIdItem(stdScheduleId);
        const requestData: StdScheduleRequest = {
            stdScheduleId,
        };

        try {
            const response = await postGetStdSchedule(requestData);
            console.log('Fetched Standard Schedule:', response);
            setFormDataSchedule(response);
            // setModal1(false);
            // setModal2(true);
        } catch (error) {
            console.error('Error fetching standard schedule:', error);
        }
    };

    const updateStdSchedule = async () => {
        setModal1(true);
        setModal2(false);
        const requestData: UpdateStdScheduleRequest = {
            stdScheduleId: stdScheduleIdItem,
            potShowFlag: formDataSchedule.potShowFlag,
        };
    
        try {
            const response = await postUpdateStdSchedule(requestData);
            console.log('Standard Schedule updated successfully:', response);
            
            handleOpenSiteCode(siteCodeIdItem);
    
            setModal1(false);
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
                    noRecordsText="등록된 데이터가 없습니다."
                    columns={[
                        {
                            accessor: 'index',
                            title: '순번',
                            width: 100,
                            textAlign: 'center',
                            render: (_: StdScheduleSite, index: number) => <span>{index + 1}</span>,
                        },
                        {
                            accessor: 'siteNameKr',
                            title: '사이트명',
                            width: 150,
                            textAlign: 'center',
                            render: (record) => (
                                <div className="flex justify-center">
                                    <button onClick={() => handleOpenSiteCode(record.siteCodeId)} className="w-full text-center text-blue-500 underline">
                                        {(record as StdScheduleSite).siteNameKr}
                                    </button>
                                </div>
                            ),
                        },
                        {
                            accessor: 'showFlag',
                            title: '표출여부',
                            width: 100,
                            textAlign: 'center',
                        },
                        {
                            accessor: 'details',
                            title: '상세',
                            width: 100,
                            textAlign: 'center',
                            render: (record: StdScheduleSite) => (
                                <div className="flex justify-center">
                                    <button onClick={() => openDetailFlag(parseInt(record.showFlagId))} type="button" className="btn btn-success">
                                        상세
                                    </button>
                                </div>
                            ),
                        },
                    ]}
                    highlightOnHover
                    minHeight={250}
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
                                                            className="h-8 w-full border-none bg-gray-100 p-1 ps-2 focus:outline-none"
                                                        />
                                                    </div>
                                                    <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                                    <div className="col-span-4 flex items-center border-b border-r bg-white p-2">
                                                        <label className="ml-2 mr-4">
                                                            <input
                                                                type="radio"
                                                                name="showFlag"
                                                                defaultValue={formData.showFlag}
                                                                checked={formData.showFlag === 'Y'}
                                                                onChange={() => setFormData((prev) => ({ ...prev, showFlag: 'Y' }))}
                                                            />
                                                            표출함
                                                        </label>
                                                        <label>
                                                            <input
                                                                type="radio"
                                                                name="showFlag"
                                                                defaultValue={formData.showFlag}
                                                                checked={formData.showFlag === 'N'}
                                                                onChange={() => setFormData((prev) => ({ ...prev, showFlag: 'N' }))}
                                                            />{' '}
                                                            표출안함
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={handleUpdateFlag}>
                                                        수정
                                                    </button>
                                                    <button type="button" className="btn btn-outline-dark gap-2" onClick={() => setModal3(false)}>
                                                        목록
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
                    <Dialog
                        as="div"
                        open={modal2}
                        onClose={() => {
                            setModal2(false);
                        }}
                    >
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
                                                <IconArrowBackward />
                                                <span>이전으로</span>
                                            </button>
                                            <h2 className="mb-8 text-2xl font-bold">{selectedTitle}</h2>
                                            
                                            <div className="mb-4 flex flex-wrap gap-4">
                                                <button
                                                    type="button"
                                                    className={`btn ${showFilters ? 'btn-outline-primary' : 'btn-primary'} px-4 py-2 rounded-lg flex items-center gap-2`}
                                                    onClick={() => setShowFilters(!showFilters)}
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                                                    </svg>
                                                    {showFilters ? '검색 필터 숨기기' : '검색 필터 표시'}
                                                </button>

                                                {showFilters && (
                                                    <div className="w-full bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                                                        <div className="flex flex-col gap-4">
                                                            <div className="flex items-center">
                                                                <label className="w-32 text-sm font-medium">타이틀</label>
                                                                <input
                                                                    type="text"
                                                                    className="form-input flex-1"
                                                                    value={filters.title}
                                                                    onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                                                                    onKeyPress={handleKeyPress}
                                                                    placeholder="타이틀 검색어 입력"
                                                                />
                                                            </div>

                                                            <div className="flex justify-end gap-2 mt-4">
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-outline-danger"
                                                                    onClick={resetFilters}
                                                                >
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                                                    </svg>
                                                                    초기화
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-primary"
                                                                    onClick={handleSearch}
                                                                >
                                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                                    </svg>
                                                                    검색
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <DataTable<StdSchedule>
                                                className="table-hover whitespace-nowrap"
                                                withTableBorder={true}
                                                withColumnBorders
                                                striped
                                                highlightOnHover
                                                records={stdSchedules}
                                                noRecordsText="등록된 데이터가 없습니다."
                                                columns={[
                                                    {
                                                        accessor: 'rowNum',
                                                        title: '순번',
                                                        width: 100,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'siteNameEng',
                                                        title: '사이트명',
                                                        width: 100,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'title',
                                                        title: '행사명',
                                                        width: 300,
                                                        textAlign: 'center',
                                                    },
                                                    {
                                                        accessor: 'title',
                                                        title: '행사기간',
                                                        width: 250,
                                                        textAlign: 'center',
                                                        render: (record: StdSchedule) => {
                                                            const startDate = new Date(record.startDate).toISOString().split('T')[0];
                                                            const endDate = new Date(record.endDate).toISOString().split('T')[0];
                                                            return <span>{`${startDate} ~ ${endDate}`}</span>;
                                                        },
                                                    },
                                                    {
                                                        accessor: 'potShowFlag',
                                                        title: '표출여부',
                                                        width: 100,
                                                        textAlign: 'center',
                                                        render: (record) => <span className="font-bold">{record.potShowFlag}</span>,
                                                    },
                                                    {
                                                        accessor: 'details',
                                                        title: '상세',
                                                        width: 100,
                                                        textAlign: 'center',
                                                        render: (record: StdSchedule) => (
                                                            <div className="flex justify-center">
                                                                <button onClick={() => handleOpenDetailSchedule(record.stdScheduleId)} type="button" className="btn btn-success">
                                                                    상세
                                                                </button>
                                                            </div>
                                                        ),
                                                    },
                                                ]}
                                                totalRecords={totalRecords}
                                                recordsPerPage={pageSize}
                                                page={page}
                                                onPageChange={setPage}
                                                minHeight={250}
                                                paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                                                paginationWithEdges
                                                paginationActiveBackgroundColor="blue"
                                                getPaginationControlProps={(control) => ({
                                                    onClick: () => {
                                                        if (control === 'first') setPage(1);
                                                        else if (control === 'last') setPage(Math.ceil(totalRecords / pageSize));
                                                        else if (control === 'previous') setPage(page - 1);
                                                        else if (control === 'next') setPage(page + 1);
                                                    }
                                                })}                                    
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
                                        <div className="grid grid-cols-5 gap-px bg-gray-200">
                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사명</div>
                                            {/* <div className="col-span-4 border-t bg-white p-2 ps-4"> */}
                                            <div className="col-span-4 bg-white p-2">
                                                <input
                                                    type="text"
                                                    name="category"
                                                    defaultValue={formDataSchedule.title}
                                                    readOnly
                                                    className="h-8 w-full border-none bg-gray-100 p-1 ps-2 focus:outline-none"
                                                />
                                            </div>
                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">구분</div>
                                            <div className="col-span-4 bg-white p-2">
                                                <input
                                                    type="text"
                                                    name="category"
                                                    defaultValue={formDataSchedule.relatedOrg}
                                                    readOnly
                                                    className="h-8 w-full border-none bg-gray-100 p-1 ps-2 focus:outline-none"
                                                />
                                            </div>
                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">표출여부</div>
                                            <div className="col-span-4 flex items-center gap-2 bg-white p-2 ">
                                                <label className="inline-flex items-center">
                                                    <input
                                                        type="radio"
                                                        className="form-radio"
                                                        name="status"
                                                        defaultValue={formDataSchedule.potShowFlag}
                                                        checked={formDataSchedule.potShowFlag === 'Y'}
                                                        onChange={() => setFormDataSchedule((prev) => ({ ...prev, potShowFlag: 'Y' }))}
                                                    />
                                                    <span className="ml-2">표출함</span>
                                                </label>
                                                <label className="inline-flex items-center">
                                                    <input
                                                        type="radio"
                                                        className="form-radio"
                                                        name="status"
                                                        defaultValue={formDataSchedule.potShowFlag}
                                                        checked={formDataSchedule.potShowFlag === 'N'}
                                                        onChange={() => setFormDataSchedule((prev) => ({ ...prev, potShowFlag: 'N' }))}
                                                    />
                                                    <span className="ml-2">표출안함</span>
                                                </label>
                                            </div>
                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사기간</div>
                                            <div className="col-span-4 flex items-center bg-white p-2 ">
                                                <div className="relative w-full sm:w-1/2">
                                                    <Flatpickr
                                                        value={formDataSchedule.startDate}
                                                        options={{ 
                                                            clickOpens: false,
                                                            dateFormat: 'Y-m-d', 
                                                            // position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input w-full bg-gray-100 pr-10"
                                                        placeholder="2024.10.10"
                                                        readOnly
                                                    />
                                                </div>
                                                <span className="mx-2 text-gray-500">~</span>
                                                <div className="relative w-full sm:w-1/2">
                                                    <Flatpickr
                                                        value={formDataSchedule.endDate}
                                                        options={{ 
                                                            clickOpens: false,
                                                            dateFormat: 'Y-m-d', 
                                                            // position: isRtl ? 'auto right' : 'auto left',
                                                            defaultDate: new Date(),
                                                            locale: Korean,
                                                            disableMobile: true,
                                                            onReady: function(selectedDates, dateStr, instance) {
                                                                instance.monthElements.forEach(month => {
                                                                    month.style.order = '2';
                                                                });
                                                                instance.yearElements.forEach(year => {
                                                                    year.style.order = '1';
                                                                });
                                                            },
                                                        }}
                                                        className="form-input w-full bg-gray-100 pr-10"
                                                        placeholder="2024.10.25"
                                                        readOnly
                                                    />
                                                </div>
                                            </div>
                                            {/* <div className="col-span-4 flex items-center bg-white p-2 ">
                                                <div className="relative w-full sm:w-1/2">
                                                    <Flatpickr
                                                        value={formDataSchedule.startDate}
                                                        onChange={(date) => handleDateChange(date[0], 'startDate')}
                                                        className="form-input w-full pr-10"
                                                        placeholder="2024.10.10"
                                                    />
                                                </div>
                                                <span className="mx-2 text-gray-500">~</span>
                                                <div className="relative w-full sm:w-1/2">
                                                    <Flatpickr
                                                        value={formDataSchedule.endDate}
                                                        onChange={(date) => handleDateChange(date[0], 'endDate')}
                                                        className="form-input w-full pr-10"
                                                        placeholder="2024.10.25"
                                                    />
                                                </div>
                                            </div> */}
                                            <div className="flex items-center justify-center border-r bg-gray-100 p-2 text-center font-semibold">행사내용</div>
                                            <div className="col-span-4 bg-white p-2 ps-4">
                                                <textarea
                                                    rows={3}
                                                    className="form-textarea min-h-[130px] resize-none bg-gray-100"
                                                    placeholder="자료 상세설명"
                                                    value={formDataSchedule.summary}
                                                    // onChange={(e) => setFormDataSchedule((prev) => ({ ...prev, summary: e.target.value }))}
                                                    readOnly
                                                ></textarea>
                                            </div>
                                        </div>
                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={updateStdSchedule}>
                                                수정
                                            </button>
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
                                        </div>
                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }
                    
                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }
                    
                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </div>
        </div>
    );
};

export default MajorEventListTable;
