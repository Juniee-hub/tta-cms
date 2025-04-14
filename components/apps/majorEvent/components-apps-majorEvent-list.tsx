'use client';
import { UpdateFormButton, ListFormButton, PreviouslyButton, CreateFormButton } from '@/components/common/button/form';
import { EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { useApiPortals } from '@/services/portals';
import { UpdateCmsScheduleSiteFlagSchema, UpdateCmsScheduleSiteFlagType } from '@/types/apps/majorEvent/schema';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleRequest, UpdateStdScheduleSiteRequest } from '@/types/parameters';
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
    relatedOrg: '',
    title: '',
    potShowFlag: '',
    startDate: '',
    endDate: '',
    summary: '',
    link: '',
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

    const { postGetStdScheduleSites, postGetStdScheduleSite, postUpdateStdScheduleSite, postGetStdSchedules, postGetStdSchedule, postUpdateStdSchedule } = useApiPortals();

    const [formData, setFormData] = useState<StdScheduleSiteResponse>(defaultValue);
    const [formDataSchedule, setFormDataSchedule] = useState<StdScheduleResponse>(defaultValueSchedule);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [isUpdateSiteModalOpen, setIsUpdateSiteModalOpen] = useState(false);
    const [isUpdateScheduleModalOpen, setIsUpdateScheduleModalOpen] = useState(false);
    const [isCreateScheduleModalOpen, setIsCreateScheduleModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [isEdit, setIsEdit] = useState(false);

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
        
        
        setScheduleListModal(false);
        setIsLoading(false);
    };

    const updateStdSchedule = async () => {
        setIsUpdateScheduleModalOpen(false);
        setIsLoading(true);
        
        const requestData: UpdateStdScheduleRequest = {
            stdScheduleId: stdScheduleIdItem,
            potShowFlag: formDataSchedule.potShowFlag,
        };
        
        try {
            const response = await postUpdateStdSchedule(requestData);
            console.log('Standard Schedule updated successfully:', response);
            
            handleOpenSiteCode(siteCodeIdItem);
            
        } catch (error) {
            console.log('Error updating standard schedule:', error);
        }
        
        setScheduleListModal(false);
        setIsLoading(false);
    };

    const handleCloseScheduleListModal = () => {
        setSiteCodeIdItem(0);
        fixedFilters = defaultFilters;
        
        setTimeout(() => {
            setFilters(defaultFilters);
            setPage(1);
            setSiteListModal(false);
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
            width: 200,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div className="flex justify-center">행사명</div>,
            width: 300,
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
            width: 100,
            textAlign: 'center',
            render: (record: StdSchedule) => (
                <div className="flex justify-center">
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
                                            <div className="">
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
                                                </form>
                                            </div>
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton text="목록" onClick={() => setSiteDisplayFlagModal(false)} />
                                                <UpdateFormButton type="button" text="수정" onClick={() => setIsUpdateSiteModalOpen(true)} />
                                            </div>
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
                                        <ListFormButton text="목록" onClick={() => setSiteListModal(false)} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <Transition appear show={scheduleListModal} as={Fragment}>
                <Dialog as="div" open={scheduleListModal} onClose={() => setScheduleListModal(false)}>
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

                                    <ModalCloseButton handleCloseModal={() => setScheduleListModal(false)} />
                                    
                                    <ModalTitle title={`주요 행사 상세 ${isEdit ? '수정' : '등록'}`}/>

                                    <form>
                                        <FormField.Input
                                            label="행사명"
                                            id="title"
                                            value={formDataSchedule.title}
                                            readOnly={isEdit}
                                            count={false}
                                        />

                                        <FormField.Input
                                            label="구분"
                                            id="relatedOrg"
                                            value={formDataSchedule.siteNameEng}
                                            readOnly={isEdit}
                                            count={false}
                                        />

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
                                                setValue('potShowFlag', value);
                                            }}
                                            error={errors.potShowFlag?.message}
                                            required
                                        />

                                        <FormField.Input
                                            label="링크"
                                            id="link"
                                            value={formDataSchedule.link}
                                            // required
                                            count={false}
                                        />

                                        <FormField.DatePickerPeriod
                                            label="행사기간"
                                            startDate={formDataSchedule.startDate}
                                            endDate={formDataSchedule.endDate}
                                            onStartDateChange={(value) => handleDateChange(value, 'startDate')}
                                            onEndDateChange={(value) => handleDateChange(value, 'endDate')}
                                            readOnly={isEdit}
                                        />

                                        <FormField.TextArea
                                            label="행사내용"
                                            id="title"
                                            value={formDataSchedule.summary}
                                            readOnly={isEdit}
                                            maxLength={100}
                                            count={false}
                                        />
                                        
                                    </form>
                                    <div className={`mt-8 flex items-center justify-end gap-2`}>
                                        <ListFormButton
                                            text="목록"
                                            onClick={() => {
                                                setScheduleListModal(false);
                                                // setSiteListModal(true);
                                            }}
                                        />
                                        {isEdit ? (
                                            <UpdateFormButton type="button" text="수정" onClick={() => setIsUpdateScheduleModalOpen(true)} />
                                        ) : (
                                            <CreateFormButton type="button" text="등록" onClick={() => setIsCreateScheduleModalOpen(true)} />
                                        )}
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* 수정 확인 모달 (사이트 출력 여부) */}
            <CheckModal isOpen={isUpdateSiteModalOpen} onClose={() => setIsUpdateSiteModalOpen(false)} onConfirm={handleUpdateFlag} type="update" />

            {/* 수정 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isUpdateScheduleModalOpen} onClose={() => setIsUpdateScheduleModalOpen(false)} onConfirm={updateStdSchedule} type="update" />

            {/* 등록 확인 모달 (사이트 내 행사 출력 여부) */}
            <CheckModal isOpen={isCreateScheduleModalOpen} onClose={() => setIsCreateScheduleModalOpen(false)} onConfirm={createStdSchedule} type="create" />

            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default MajorEventListTable;
