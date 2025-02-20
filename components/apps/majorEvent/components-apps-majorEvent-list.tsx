'use client';
import { EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import DatePicker from '@/components/common/datepicker/date-picker';
import { FormField } from '@/components/common/form/FormField';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import IconArrowBackward from '@/components/icon/icon-arrow-backward';
import IconX from '@/components/icon/icon-x';
import { useApiPortals } from '@/services/portals';
import { UpdateCmsScheduleSiteFlagSchema, UpdateCmsScheduleSiteFlagType } from '@/types/apps/majorEvent/schema';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleRequest, UpdateStdScheduleSiteRequest } from '@/types/parameters';
import { StdSchedule, StdScheduleResponse, StdScheduleSite, StdScheduleSiteResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import 'flatpickr/dist/flatpickr.css';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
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
};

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
    const [filters, setFilters] = useState(defaultFilters);
    const [modalCheck, setModalCheck] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<UpdateCmsScheduleSiteFlagType>({
        resolver: zodResolver(UpdateCmsScheduleSiteFlagSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const handleRadioChange = (value: string) => {
        setFormData((prev) => ({
            ...prev,
            showFlag: value,
        }));
        setFormDataSchedule((prev) => ({
            ...prev,
            potShowFlag: value,
        }));
    };

    const onSubmit = handleSubmit(async (data) => {
        return;
    });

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
        // setModal2(false);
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

    const site_columns = [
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
            title: '관리',
            width: 100,
            textAlign: 'center',
            render: (record: StdScheduleSite) => (
                <div className="flex justify-center">
                    <EditButton text="수정" onClick={() => openDetailFlag(parseInt(record.showFlagId))} />
                </div>
            ),
        },
    ] as DataTableColumn<StdScheduleSite>[];

    const schedule_columns = [
        {
            accessor: 'rowNum',
            title: '순번',
            width: 75,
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
            width: 250,
            textAlign: 'center',
        },
        {
            accessor: 'eventPeriod',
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
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (record: StdSchedule) => (
                <div className="flex justify-center">
                    <EditButton text="수정" onClick={() => handleOpenDetailSchedule(record.stdScheduleId)} />
                </div>
            ),
        },
    ] as DataTableColumn<StdSchedule>[];

    return (
        <div className="panel mt-6">
            <DataTableWrapper data={stdScheduleSites} columns={site_columns} paginationBool={false} />
            <Transition appear show={modal3} as={Fragment}>
                <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                            <div className="p-5">
                                                <form onSubmit={onSubmit}>
                                                    <FormField.Input
                                                        label="사이트명"
                                                        id="siteNameEng"
                                                        value={formData.siteNameEng}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('siteNameEng', e.target.value);
                                                        }}
                                                        readOnly
                                                        error={errors.siteNameEng?.message}
                                                        required
                                                        maxLength={100}
                                                    />
                                                    <FormField.Radio
                                                        label="표출여부"
                                                        name="activeFlag"
                                                        options={[
                                                            { label: '표출함', value: 'Y' },
                                                            { label: '표출안함', value: 'N' },
                                                        ]}
                                                        value={formData.showFlag as 'Y' | 'N'}
                                                        onChange={(value) => {
                                                            handleRadioChange(value);
                                                            setValue('showFlag', value);
                                                        }}
                                                        error={errors.showFlag?.message}
                                                        required
                                                    />
                                                </form>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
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
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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

                                        <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                                            <TextFilter
                                                label="행사명"
                                                value={filters.title}
                                                onChange={(value) => setFilters({ ...filters, title: value })}
                                                placeholder="행사명 검색어 입력"
                                                onKeyPress={handleKeyPress}
                                            />
                                        </SearchFilter>

                                        <DataTableWrapper
                                            data={stdSchedules}
                                            columns={schedule_columns}
                                            paginationBool={true}
                                            totalRecords={totalRecords}
                                            page={page}
                                            pageSize={pageSize}
                                            onPageChange={setPage}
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
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                    <div className="p-5">
                                        <FormField.Input label="행사명" id="title" value={formDataSchedule.title} readOnly required maxLength={100} />
                                        <FormField.Input label="구분" id="relatedOrg" value={formDataSchedule.relatedOrg} readOnly required maxLength={100} />
                                        <FormField.Radio
                                            label="표출여부"
                                            name="potShowFlag"
                                            options={[
                                                { label: '표출함', value: 'Y' },
                                                { label: '표출안함', value: 'N' },
                                            ]}
                                            value={formDataSchedule.potShowFlag as 'Y' | 'N'}
                                            onChange={(value) => {
                                                handleRadioChange(value);
                                                setValue('potShowFlag', value);
                                            }}
                                            error={errors.potShowFlag?.message}
                                            required
                                        />

                                        <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-5 md:gap-6">
                                            <label htmlFor="displayPeriod" className="w-full shrink-0 text-center sm:w-28 sm:text-left">
                                                행사기간
                                                <span className="ml-1 text-red-500">*</span>
                                            </label>
                                            <div className="w-full">
                                                <div className="flex w-full items-center">
                                                    <div className="pointer-events-none relative w-full cursor-not-allowed sm:w-1/2">
                                                        <DatePicker value={formDataSchedule.startDate} onChange={(date) => handleDateChange(date, 'startDate')} placeholder="2024.10.10" />
                                                    </div>
                                                    <span className="mx-2 text-gray-500">~</span>
                                                    <div className="pointer-events-none relative w-full cursor-not-allowed sm:w-1/2">
                                                        <DatePicker value={formDataSchedule.endDate} onChange={(date) => handleDateChange(date, 'endDate')} placeholder="2024.10.25" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <FormField.TextArea label="구분" id="title" value={formDataSchedule.summary} readOnly required maxLength={100} />
                                    </div>
                                    <div className={`mt-8 flex items-center justify-end gap-2`}>
                                        <button type="button" className="btn btn-primary ltr:ml-3 rtl:mr-3" onClick={() => setModalCheck(true)}>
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
            <Transition appear show={modalCheck} as={Fragment}>
                <Dialog as="div" open={modalCheck} onClose={() => setModalCheck(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModalCheck(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <div className="bg-[#fbfbfb] py-4 text-center text-xl font-bold dark:bg-[#121c2c]">수정을 진행하시겠습니까?</div>
                                    <div className="p-5">
                                        <p className="text-center">정말로 진행하시겠습니까?</p>
                                        <div className="mt-8 flex items-center justify-center">
                                            <button
                                                type="button"
                                                className="btn btn-primary ltr:ml-4 rtl:mr-4"
                                                onClick={() => {
                                                    if (modal3) {
                                                        handleUpdateFlag();
                                                        setModalCheck(false);
                                                    } else if (modal1) {
                                                        updateStdSchedule();
                                                        setModalCheck(false);
                                                    }
                                                }}
                                            >
                                                확인
                                            </button>
                                            <button type="button" className="btn btn-outline-danger ltr:ml-2 rtl:mr-2" onClick={() => setModalCheck(false)}>
                                                취소
                                            </button>
                                        </div>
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
    );
};

export default MajorEventListTable;
