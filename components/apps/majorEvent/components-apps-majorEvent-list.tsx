'use client';
import { UpdateFormButton, ListFormButton, PreviouslyButton, CreateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/portals';
import { 
    UpdateCmsScheduleSiteFlagSchema, UpdateCmsScheduleSiteFlagType,
    CreateCmsStdScheduleSchema, CreateCmsStdScheduleType,
    UpdateCmsStdScheduleDetailSchema, UpdateCmsStdScheduleDetailType,
    UpdateCmsStdScheduleDetail_Nositecode2or3_Schema, UpdateCmsStdScheduleDetail_Nositecode2or3_Type
 } from '@/types/apps/majorEvent/schema';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleDetailRequest, UpdateStdScheduleRequest, UpdateStdScheduleSiteRequest } from '@/types/parameters';
import { StdSchedule, StdScheduleResponse, StdScheduleSite, StdScheduleSiteResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';

const defaultValue = {
    showFlagId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    siteNameKr: '',
    showFlag: 'Y',
};

const defaultValueSchedule = {
    stdScheduleId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    siteNameKr: '',
    relatedOrg: '',
    title: '',
    potShowFlag: 'Y',
    startDate: new Date().toISOString().split(".")[0], // .000Z
    endDate: new Date().toISOString().split(".")[0], // .000Z
    summary: '',
    url: '',
};

const defaultFilters = {
    title: '',
};

let fixedFilters = defaultFilters;

const MajorEventListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [selectedTitle, setSelectedTitle] = useState<string>('');
    const [scheduleListModal, setScheduleListModal] = useState(false);
    const [siteListModal, setSiteListModal] = useState(false);
    const [siteDisplayFlagModal, setSiteDisplayFlagModal] = useState(false);
    const [siteCodeIdItem, setSiteCodeIdItem] = useState<number>(0);
    const [stdScheduleIdItem, setStdScheduleIdItem] = useState<number>(0);
    const [stdScheduleSites, setStdScheduleSites] = useState<StdScheduleSite[]>([]);
    const [stdSchedules, setStdSchedules] = useState<StdSchedule[]>([]);

    const { postGetStdScheduleSites,
            postGetStdScheduleSite,
            postUpdateStdScheduleSite,
            postGetStdSchedules,
            postGetStdSchedule,
            postUpdateStdSchedule,
            postCreateStdSchedule,
            postUpdateStdScheduleDetail,
            postDeleteStdScheduleDetail,
 } = useApiPortals();

    const [formData, setFormData] = useState<StdScheduleSiteResponse>(defaultValue);
    const [formDataSchedule, setFormDataSchedule] = useState<StdScheduleResponse>(defaultValueSchedule);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [isUpdateSiteModalOpen, setIsUpdateSiteModalOpen] = useState(false);
    const [isCreateScheduleModalOpen, setIsCreateScheduleModalOpen] = useState(false);
    const [isUpdateScheduleModalOpen, setIsUpdateScheduleModalOpen] = useState(false);
    const [isUpdateSchedule_no2or3_ModalOpen, setIsUpdateSchedule_no2or3_ModalOpen] = useState(false);
    const [isDeleteScheduleModalOpen, setIsDeleteScheduleModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [siteCodeId, setSiteCodeId] = useState(0);
    const [stdScheduleId, setStdScheduleId] = useState(0);
    
    const [isEdit, setIsEdit] = useState(false);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset
    } = useForm<UpdateCmsScheduleSiteFlagType>({
        resolver: zodResolver(UpdateCmsScheduleSiteFlagSchema),
        defaultValues: defaultValue,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const {
        handleSubmit: handleSubmitSchedule,
        formState: { errors: scheduleErrors },
        setValue: setScheduleValue,
        reset: resetSchedule
    } = useForm<UpdateCmsStdScheduleDetailType | CreateCmsStdScheduleType | UpdateCmsStdScheduleDetail_Nositecode2or3_Type>({
        resolver: zodResolver(isEdit ? (siteCodeId!=2 && siteCodeId !=3) ? UpdateCmsStdScheduleDetail_Nositecode2or3_Schema : UpdateCmsStdScheduleDetailSchema : CreateCmsStdScheduleSchema),
        defaultValues: defaultValueSchedule,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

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
        if (siteDisplayFlagModal) {
            setIsUpdateSiteModalOpen(true);
        }
    });

    const onSubmitSchedule = handleSubmitSchedule(async (data) => {
        if (isEdit) {
            if (siteCodeId !== 2 && siteCodeId !== 3) {
                setIsUpdateSchedule_no2or3_ModalOpen(true);
            } else {
                setIsUpdateScheduleModalOpen(true);
            }
        } else {
            setIsCreateScheduleModalOpen(true)
        }
    },
    (errors) => {
        console.log('errors', errors);
    });

    const fetchStdScheduleSites = async () => {
        try {
            const data = await postGetStdScheduleSites();
            setStdScheduleSites(data);
        } catch (err) {
            console.log({ err });
        }
    };

    const handleDateChange = (value: Date | string | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        const formattedDate = parsedDate.toISOString().replace(".000Z", "");

        if (field === 'startDate' && new Date(formattedDate) > new Date(formDataSchedule.endDate)) {
            setFormDataSchedule((prev) => ({
                ...prev,
                startDate: formattedDate,
                endDate: '',
            }));
            setScheduleValue('endDate', '');
            setScheduleValue('startDate', formattedDate);
        } else if (field === 'endDate' && new Date(formattedDate) < new Date(formDataSchedule.startDate)) {
            setFormDataSchedule((prev) => ({
                ...prev,
                endDate: formattedDate,
                startDate: '',
            }));
            setScheduleValue('startDate', '');
            setScheduleValue('endDate', formattedDate);
        } else {
            setFormDataSchedule((prev) => ({
                ...prev,
                [field]: formattedDate,
            }));
            if (field === 'startDate') {
                setScheduleValue('startDate', formattedDate);
            } else if (field === 'endDate') {
                setScheduleValue('endDate', formattedDate);
            }
        }
    };

    const openDetailFlag = async (showFlagId: number) => {
        try {
            const data = await postGetStdScheduleSite({ showFlagId });
            setFormData(data);
        } catch (err) {
            console.log({ err });
        }
        setSiteDisplayFlagModal(true);
    };

    const handleUpdateFlag = async () => {
        setIsUpdateSiteModalOpen(false);
        setIsLoading(true);

        try {
            const requestData: UpdateStdScheduleSiteRequest = {
                showFlagId: formData.showFlagId,
                showFlag: formData.showFlag,
            };

            const response = await postUpdateStdScheduleSite(requestData);
            console.log('Schedule site updated successfully:', response);

            fetchStdScheduleSites();

        } catch (error) {
            console.log('Error updating schedule site:', error);
        }
        
        setSiteDisplayFlagModal(false);
        setIsLoading(false);
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        if (page === 1) {
            handleOpenSiteCode(siteCodeIdItem);
        } else {
            setPage(1);
        }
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
        setSiteListModal(true);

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
            console.log('Error fetching standard schedules:', error);
        }
    };

    useEffect(() => {
        fetchStdScheduleSites();
    }, []);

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

    // const filterSchedules = (schedules, keyword) => {
    //     if (!keyword) return schedules;
    //     return schedules.filter((schedule) => schedule.title.toLowerCase().includes(keyword.toLowerCase()));
    // };

    const handleOpenDetailSchedule = async (stdScheduleId: number | null) => {
        if (stdScheduleId) {
            setIsEdit(true);
            setStdScheduleIdItem(stdScheduleId);
            const requestData: StdScheduleRequest = {
                stdScheduleId,
            };

            try {
                const response = await postGetStdSchedule(requestData);
                console.log('Fetched Standard Schedule:', response);
                setFormDataSchedule(response);
                resetSchedule(response);
                if (!response.summary) {
                    setScheduleValue('summary', '')
                }
            } catch (error) {
                console.log('Error fetching standard schedule:', error);
            }
        }
        else {
            setIsEdit(false);
            setFormDataSchedule(defaultValueSchedule);
        }
        
        setScheduleListModal(true);
    };
    
    const createStdSchedule = async () => {
        setIsCreateScheduleModalOpen(false);
        setIsLoading(true);
        
        const request = {
            title: formDataSchedule.title,
            siteCodeId: siteCodeId,
            potShowFlag: formDataSchedule.potShowFlag,
            url: formDataSchedule.url,
            startDate: formDataSchedule.startDate,
            endDate: formDataSchedule.endDate,
            summary: formDataSchedule.summary,
        }
        
        try {
            await postCreateStdSchedule(request)
        } catch (error) {
            console.log('Error fetching standard schedule:', error);
        }
        
        handleOpenSiteCode(siteCodeId);
        handleCloseScheduleDetailModal();
        setIsLoading(false);
    };

    const updateStdSchedule = async () => {
        setIsUpdateScheduleModalOpen(false);
        setIsLoading(true);
        
        const requestData: UpdateStdScheduleDetailRequest = {
            stdScheduleId: formDataSchedule.stdScheduleId,
            title: formDataSchedule.title,
            siteCodeId: siteCodeId,
            potShowFlag: formDataSchedule.potShowFlag,
            url: formDataSchedule.url,
            startDate: formDataSchedule.startDate,
            endDate: formDataSchedule.endDate,
            summary: formDataSchedule.summary,
        };
        
        try {
            await postUpdateStdScheduleDetail(requestData);
            handleOpenSiteCode(siteCodeIdItem);
        } catch (error) {
            console.log('Error updating standard schedule:', error);
        }

        handleOpenSiteCode(siteCodeId);
        handleCloseScheduleDetailModal();
        setIsLoading(false);
    };

    const updateStdSchedule_No_Sitecode2or3 = async () => {
        setIsUpdateSchedule_no2or3_ModalOpen(false);
        setIsLoading(true);
        
        const requestData: UpdateStdScheduleRequest = {
            stdScheduleId: formDataSchedule.stdScheduleId,
            potShowFlag: formDataSchedule.potShowFlag,
        };
        
        try {
            await postUpdateStdSchedule(requestData);
            handleOpenSiteCode(siteCodeIdItem);
        } catch (error) {
            console.log('Error updating standard schedule:', error);
        }

        handleOpenSiteCode(siteCodeId);
        handleCloseScheduleDetailModal();
        setIsLoading(false);
    };

    const deleteStdSchedule = async () => {
        setIsDeleteScheduleModalOpen(false);
        setIsLoading(true);
        
        const requestData = {
            siteCodeId: siteCodeId,
            stdScheduleId: stdScheduleId,
        };
        
        try {
            await postDeleteStdScheduleDetail(requestData);
        } catch (error) {
            console.log('Error deleting standard schedule:', error);
        }
        
        handleOpenSiteCode(siteCodeId);
        setScheduleListModal(false);
        setIsLoading(false);
    };

    const handleCloseScheduleListModal = () => {
        resetSchedule(defaultValueSchedule);
        setSiteCodeIdItem(0);
        fixedFilters = defaultFilters;
        setSiteListModal(false);
        
        setTimeout(() => {
            setFilters(defaultFilters);
            setPage(1);
            setFormDataSchedule(defaultValueSchedule);
        }, 150);
    }
    
    const handleCloseScheduleDetailModal = () => {
        resetSchedule(defaultValueSchedule);
        setScheduleListModal(false);
        
        setTimeout(() => {
            setFilters(defaultFilters);
            setPage(1);
            setFormDataSchedule(defaultValueSchedule);
        }, 150);
    }

    const site_columns = [
        {
            accessor: 'index',
            title: '번호',
            width: 100,
            textAlign: 'center',
            render: (_: StdScheduleSite, index: number) => <span>{index + 1}</span>,
        },
        {
            accessor: 'siteNameKr',
            title: '사이트명',
            width: 350,
            textAlign: 'center',
            render: (record) => (
                <div className="flex justify-center">
                    <UnderlineButton onClick={() => {
                            setSelectedTitle(record.siteNameKr);
                            setSiteCodeId(record.siteCodeId);
                            handleOpenSiteCode(record.siteCodeId);
                        }}
                        text={(record as StdScheduleSite).siteNameKr}
                    />
                </div>
            ),
        },
        {
            accessor: 'showFlag',
            title: '표출 여부',
            width: 150,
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
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'siteNameKr',
            title: '사이트명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div className="flex justify-center">행사명</div>,
            width: 200,
            textAlign: 'left',
            render: (record: StdSchedule) => 
                <div className="whitespace-pre-wrap break-keep">
                    {record.title}
                </div>
        },
        {
            accessor: 'eventPeriod',
            title: '행사기간',
            width: 250,
            textAlign: 'center',
            render: (record: StdSchedule) => {
                const startDate = record.startDate?.split('T')[0];
                const endDate = record.endDate?.split('T')[0];
                return <span>{`${startDate} ~ ${endDate}`}</span>;
            },
        },
        {
            accessor: 'potShowFlag',
            title: '표출 여부',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'details',
            title: '관리',
            width: 200,
            textAlign: 'center',
            render: (record: StdSchedule) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => {setStdScheduleId(record.stdScheduleId); setIsDeleteScheduleModalOpen(true);}} />
                    <EditButton text="수정" onClick={() => handleOpenDetailSchedule(record.stdScheduleId)} />
                </div>
            ),
        },
    ] as DataTableColumn<StdSchedule>[];

    return (
        <>
            <div className="panel mt-0">
                <DataTableWrapper data={stdScheduleSites} columns={site_columns} paginationBool={false} />
            </div>

            <Transition appear show={siteDisplayFlagModal} as={Fragment}>
                <Dialog
                    as="div"
                    open={siteDisplayFlagModal}
                    onClose={() => {
                        setSiteDisplayFlagModal(false);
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">

                                    <ModalCloseButton handleCloseModal={() => setSiteDisplayFlagModal(false)} />
                                    
                                    <ModalTitle title={`주요 행사 표출 여부 수정`}/>

                                    {formData && (
                                        <div>
                                            <form onSubmit={onSubmit}>
                                                <FormField.Input
                                                    label="사이트명"
                                                    id="siteNameKr"
                                                    value={formData.siteNameKr}
                                                    required
                                                    readOnly
                                                    maxLength={100}
                                                    count={false}
                                                />

                                                <FormField.Radio
                                                    label="표출 여부"
                                                    name="showFlag"
                                                    options={[
                                                        { label: '표출', value: 'Y' },
                                                        { label: '미표출', value: 'N' },
                                                    ]}
                                                    value={formData.showFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        handleRadioChange(value);
                                                        setValue('showFlag', value);
                                                    }}
                                                    error={errors.showFlag?.message}
                                                    required
                                                />
                                                <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                    <ListFormButton text="목록" onClick={() => setSiteDisplayFlagModal(false)} />
                                                    <UpdateFormButton type="submit" text="수정" />
                                                </div>
                                            </form>
                                        </div>
                                    )}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={siteListModal} as={Fragment}>
                <Dialog
                    as="div"
                    open={siteListModal}
                    onClose={handleCloseScheduleListModal}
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[70rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">

                                    <ModalCloseButton handleCloseModal={handleCloseScheduleListModal} />
                                    
                                    <ModalTitle title={selectedTitle}/>

                                    <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={() => handleOpenDetailSchedule(null)} />} >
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
                                    <div className="mt-8 flex justify-end">
                                        <ListFormButton text="목록" onClick={handleCloseScheduleListModal} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={scheduleListModal} as={Fragment}>
                <Dialog as="div" open={scheduleListModal} onClose={handleCloseScheduleDetailModal}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[50rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">

                                    <ModalCloseButton handleCloseModal={handleCloseScheduleDetailModal} />
                                    
                                    <ModalTitle title={`주요 행사 상세 ${isEdit ? '수정' : '등록'}`}/>

                                    <form onSubmit={onSubmitSchedule}>
                                        <FormField.Input
                                            label="행사명"
                                            id="title"
                                            value={formDataSchedule.title}
                                            onChange={(e) => {
                                                setFormDataSchedule({ ...formDataSchedule, title: e.target.value });
                                                setScheduleValue('title', e.target.value);
                                            }}
                                            required
                                            maxLength={300}
                                            error={scheduleErrors?.title?.message}
                                            readOnly={(siteCodeId !=2 && siteCodeId != 3)}
                                            count={!(siteCodeId !=2 && siteCodeId != 3)}
                                        />

                                        {isEdit && (
                                            <FormField.Input
                                                label="사이트명"
                                                id="siteNameKr"
                                                value={formDataSchedule.siteNameKr}
                                                count={false}
                                                readOnly
                                            />
                                        )}

                                        <FormField.Radio
                                            label="표출 여부"
                                            name="potShowFlag"
                                            options={[
                                                { label: '표출', value: 'Y' },
                                                { label: '미표출', value: 'N' },
                                            ]}
                                            value={formDataSchedule.potShowFlag as 'Y' | 'N'}
                                            onChange={(value) => {
                                                handleRadioChange(value);
                                                setScheduleValue('potShowFlag', value);
                                            }}
                                            error={scheduleErrors?.potShowFlag?.message}
                                            required
                                        />

                                        <FormField.Input
                                            label="링크"
                                            id="url"
                                            value={formDataSchedule.url}
                                            required
                                            maxLength={2000}
                                            onChange={(e) => {
                                                setFormDataSchedule({ ...formDataSchedule, url: e.target.value });
                                                setScheduleValue('url', e.target.value);
                                            }}
                                            readOnly={(siteCodeId !=2 && siteCodeId != 3)}
                                            count={!(siteCodeId !=2 && siteCodeId != 3)}
                                        />

                                        <FormField.DatePickerPeriod
                                            label="행사기간"
                                            startDate={formDataSchedule.startDate}
                                            endDate={formDataSchedule.endDate}
                                            onStartDateChange={(value) => handleDateChange(value, 'startDate')}
                                            onEndDateChange={(value) => handleDateChange(value, 'endDate')}
                                            error={[
                                                scheduleErrors?.startDate?.message ? scheduleErrors?.startDate?.message : '',
                                                scheduleErrors?.startDate?.message ? ' ' : '',
                                                scheduleErrors?.endDate?.message ? scheduleErrors?.endDate?.message : '',
                                            ].filter(Boolean).join(' ')}
                                            required
                                            readOnly={(siteCodeId !=2 && siteCodeId != 3)}
                                        />

                                        <FormField.TextArea
                                            label="행사내용"
                                            id="summary"
                                            value={formDataSchedule.summary}
                                            onChange={(e) => {
                                                setFormDataSchedule({ ...formDataSchedule, summary: e.target.value });
                                                setScheduleValue('summary', e.target.value);
                                            }}
                                            maxLength={1300}
                                            error={scheduleErrors?.summary?.message}
                                            readOnly={(siteCodeId !=2 && siteCodeId != 3)}
                                            count={!(siteCodeId !=2 && siteCodeId != 3)}
                                            // required
                                        />
                                        
                                        <div className={`mt-8 flex items-center justify-end gap-2`}>
                                            <ListFormButton text="목록" onClick={handleCloseScheduleDetailModal} />
                                            {isEdit ? (
                                                siteCodeId !== 2 && siteCodeId !== 3 ? (
                                                    <UpdateFormButton type="submit" text="수정"/>
                                                ) : (
                                                    <UpdateFormButton type="submit" text="수정" onClick={() => setScheduleValue("siteCodeId", siteCodeId)}/>
                                                )
                                            ) : (
                                                <CreateFormButton type="submit" text="등록" onClick={() => setScheduleValue("siteCodeId", siteCodeId)}/>
                                            )}
                                        </div>
                                    </form>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 수정 확인 모달 (사이트 출력 여부) */}
            <CheckModal isOpen={isUpdateSiteModalOpen} onClose={() => setIsUpdateSiteModalOpen(false)} onConfirm={handleUpdateFlag} type="update" />

            {/* 수정 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isUpdateSchedule_no2or3_ModalOpen} onClose={() => setIsUpdateSchedule_no2or3_ModalOpen(false)} onConfirm={updateStdSchedule_No_Sitecode2or3} type="update" />

            {/* 수정 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isUpdateScheduleModalOpen} onClose={() => setIsUpdateScheduleModalOpen(false)} onConfirm={updateStdSchedule} type="update" />

            {/* 등록 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isCreateScheduleModalOpen} onClose={() => setIsCreateScheduleModalOpen(false)} onConfirm={createStdSchedule} type="create" />

            {/* 삭제 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isDeleteScheduleModalOpen} onClose={() => setIsDeleteScheduleModalOpen(false)} onConfirm={deleteStdSchedule} type="delete" />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default MajorEventListTable;
