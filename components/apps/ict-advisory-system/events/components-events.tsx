'use client';
import { UpdateFormButton, ListFormButton, PreviouslyButton, CreateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton, UnderlineButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import RegisterButton from '@/components/common/datatable/register-button';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { TextFilter } from '@/components/common/search/text-filter';
import { ModalTitle } from '@/components/common/title/modal-title';
import { ModalCloseButton } from '@/components/common/title/modal-title';
import { CreateEventSchema, UpdateEventSchema, CreateEventType, UpdateEventType } from '@/types/apps/ict-advisory-system/events/schema';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetEvents, GetEventResponse } from '@/types/advisorySystem/types';
import SearchFilter from '@/components/common/search/search-form';

const defaultValues = {
    stdScheduleId: 0,
    siteNameKr: '',
    relatedOrg: null as string | null,
    url: '',
    title: '',
    summary: '',
    potShowFlag: 'Y',
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
}

const defaultFilters = {
    searchYear: '',
    title: '',
};

let fixedFilters = defaultFilters;

const EventListTable = () => {
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [recordsData, setRecordsData] = useState<GetEvents[]>([]);

    const { postGetEvents, postGetEvent, postCreateEvent, postUpdateEvent, postDeleteEvent } = useApiAdvisorySystem();

    const [formData, setFormData] = useState<GetEventResponse>(defaultValues);
    const [resetfilters, setResetfilters] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const [modal, setModal] = useState(false);

    const [isCreateScheduleModalOpen, setIsCreateScheduleModalOpen] = useState(false);
    const [isUpdateScheduleModalOpen, setIsUpdateScheduleModalOpen] = useState(false);
    const [isDeleteScheduleModalOpen, setIsDeleteScheduleModalOpen] = useState(false);

    const [isLoading, setIsLoading] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [stdScheduleId, setStdScheduleId] = useState<number>(0);

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateEventType | UpdateEventType>({
        resolver: zodResolver(isEdit ? UpdateEventSchema : CreateEventSchema),
        defaultValues: defaultValues,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const onSubmit = handleSubmit(
        async (data) => {
            if (isEdit) {
                setIsUpdateScheduleModalOpen(true);
            } else {
                setIsCreateScheduleModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
            console.log('formData', formData);
        }
    );

    const fetchGetEvents = async () => {

        const request = {
            searchYear: fixedFilters.searchYear ? Number(fixedFilters.searchYear) : null,
            title: fixedFilters.title || fixedFilters.title,
        }

        try {
            const response = await postGetEvents(request, page - 1, pageSize)
            setRecordsData(response.content);
            setTotalRecords(response.totalElements);

        } catch (error) {
            console.log(error, 'error');
        }
    }

    useEffect(() => {
        fixedFilters = defaultFilters;
        fetchGetEvents();
    }, []);

    useEffect(() => {
        fetchGetEvents();
    }, [page]);


    const fechGetEvent = async (stdScheduleId: number) => {

        const request = {
            stdScheduleId: stdScheduleId
        }

        try {
            const response = await postGetEvent(request)
            setFormData(response);
            reset(response);
        } catch (error) {
            console.log(error)
        }

        setModal(true);
    }

    const handleRowClick = (row: GetEvents) => {
        setIsEdit(true);
        fechGetEvent(row.stdScheduleId)
    }


    const CreateEvent = async () => {

        setIsLoading(true);
        
        const request = {
            title: formData.title,
            summary: formData.summary,
            url: formData.url || null,
            potShowFlag: formData.potShowFlag,
            startDate: formData.startDate,
            endDate: formData.endDate,
        };
        
        try {
            await postCreateEvent(request);
            await fetchGetEvents();
        } catch (error) {
            console.log(error);
        }

        handleCloseModal();
        setIsLoading(false);
    }

    const handleCreateClick = () => {
        setIsEdit(false);
        setFormData(defaultValues);
        setModal(true);
    }

    const UpdateEvent = async () => {

        setIsLoading(true);

        const request = {
            stdScheduleId: formData.stdScheduleId,
            title: formData.title,
            summary: formData.summary,
            url: formData.url,
            potShowFlag: formData.potShowFlag,
            startDate: formData.startDate,
            endDate: formData.endDate,
        }

        try {
            await postUpdateEvent(request)
            await fetchGetEvents();
        } catch (error) {
            console.log(error)
        }

        handleCloseModal();
        setIsLoading(false);
    }

    const DeleteEvent = async () => {

        setIsLoading(true);
        
        const request = {
            stdScheduleId: stdScheduleId,
        }

        try {
            await postDeleteEvent(request)
            await fetchGetEvents();
        } catch (error) {
            console.log(error)
        }

        handleCloseModal();
        setIsLoading(false);
    }


    const handleCloseModal = () => {
        setIsLoading(false);
        setModal(false);
        reset(defaultValues);
        setIsCreateScheduleModalOpen(false);
        setIsUpdateScheduleModalOpen(false);
        setIsDeleteScheduleModalOpen(false);
        
        setTimeout(() => {
            setIsEdit(false);
            setFormData(defaultValues);
        }, 200);
    }

    const handleSearch = () => {
        fixedFilters = {
            searchYear: filters.searchYear,
            title: filters.title,
        };

        if (page === 1) {
            fetchGetEvents();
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

    const handleDateChange = (value: Date | string | null, field: string) => {
        if (!value) return;

        const parsedDate = new Date(value);
        if (isNaN(parsedDate.getTime())) return;

        const formattedDate = parsedDate.toISOString().replace(".000Z", "");

        if (field === 'startDate' && new Date(formattedDate) > new Date(formData.endDate)) {
            setFormData((prev) => ({
                ...prev,
                startDate: formattedDate,
                endDate: '',
            }));
            setValue('endDate', '');
            setValue('startDate', formattedDate);
        } else if (field === 'endDate' && new Date(formattedDate) < new Date(formData.startDate)) {
            setFormData((prev) => ({
                ...prev,
                endDate: formattedDate,
                startDate: '',
            }));
            setValue('startDate', '');
            setValue('endDate', formattedDate);
        } else {
            setFormData((prev) => ({
                ...prev,
                [field]: formattedDate,
            }));
            if (field === 'startDate') {
                setValue('startDate', formattedDate);
            } else if (field === 'endDate') {
                setValue('endDate', formattedDate);
            }
        }
    };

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
            render: (row: GetEvents) => 
                <div className="whitespace-pre-wrap break-keep">
                    {row.title}
                </div>
        },
        {
            accessor: 'eventPeriod',
            title: '행사기간',
            width: 250,
            textAlign: 'center',
            render: (row: GetEvents) => {
                const startDate = row.startDate?.split('T')[0];
                const endDate = row.endDate?.split('T')[0];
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
            render: (row: GetEvents) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton text="삭제" onClick={() => { setStdScheduleId(row.stdScheduleId); setIsDeleteScheduleModalOpen(true); }} />
                    <EditButton text="수정" onClick={() => handleRowClick(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<GetEvents>[];

    return (
        <>
            <div className="panel mt-0">
                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters} additionalComponent={<RegisterButton onClick={handleCreateClick} />}>
                    <TextFilter label="연도" value={filters.searchYear} onChange={(value) => setFilters({ ...filters, searchYear: value })} placeholder="연도 검색어 입력 (2025)" onKeyPress={handleKeyPress} />
                    <TextFilter label="행사명" value={filters.title} onChange={(value) => setFilters({ ...filters, title: value })} placeholder="행사명 검색어 입력" onKeyPress={handleKeyPress} />
                </SearchFilter>

                <DataTableWrapper data={recordsData} columns={schedule_columns} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />

                <Transition appear show={modal} as={Fragment}>
                    <Dialog as="div" open={modal} onClose={handleCloseModal}>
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

                                        <ModalCloseButton handleCloseModal={handleCloseModal} />
                                        
                                        <ModalTitle title={`주요 행사 상세 ${isEdit ? '수정' : '등록'}`}/>

                                        <form onSubmit={onSubmit}>
                                            <FormField.Input
                                                label="행사명"
                                                id="title"
                                                value={formData.title}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, title: e.target.value })
                                                    setValue('title', e.target.value);
                                                }}
                                                error={errors.title?.message}
                                                maxLength={300}
                                                required
                                            />

                                            <FormField.Radio
                                                label="표출 여부"
                                                name="potShowFlag"
                                                options={[
                                                    { label: '표출', value: 'Y' },
                                                    { label: '미표출', value: 'N' },
                                                ]}
                                                value={formData.potShowFlag as 'Y' | 'N'}
                                                onChange={(value) => {
                                                    setFormData({ ...formData, potShowFlag: value })
                                                    setValue('potShowFlag', value);
                                                }}
                                                error={errors.potShowFlag?.message}
                                                required
                                            />

                                            <FormField.Input
                                                label="링크"
                                                id="url"
                                                value={formData.url}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, url: e.target.value })
                                                    setValue('url', e.target.value);
                                                }}
                                                maxLength={4000}
                                                error={errors.url?.message}
                                                // required
                                            />

                                            <FormField.DatePickerPeriod
                                                label="행사기간"
                                                startDate={formData.startDate}
                                                endDate={formData.endDate}
                                                onStartDateChange={(value) => handleDateChange(value, 'startDate')}
                                                onEndDateChange={(value) => handleDateChange(value, 'endDate')}
                                                error={[
                                                    errors.startDate?.message ? errors.startDate?.message : '',
                                                    errors.startDate?.message ? ' ' : '',
                                                    errors.endDate?.message ? errors.endDate?.message : '',
                                                ].filter(Boolean).join(' ')}
                                                required
                                            />

                                            <FormField.TextArea
                                                label="행사내용"
                                                id="summary"
                                                value={formData.summary}
                                                onChange={(e) => {
                                                    setFormData({ ...formData, summary: e.target.value })
                                                    setValue('summary', e.target.value);
                                                }}
                                                maxLength={3000}
                                                error={errors.summary?.message}
                                                required
                                            />
                                            
                                            <div className={`mt-8 flex items-center justify-end gap-2`}>
                                                <ListFormButton
                                                    text="목록"
                                                    onClick={() => {
                                                        setModal(false);
                                                    }}
                                                />
                                                {isEdit ? (
                                                    <UpdateFormButton type="submit" text="수정" />
                                                ) : (
                                                    <CreateFormButton type="submit" text="등록" />
                                                )}
                                            </div>
                                        </form>

                                    </Dialog.Panel>
                                </Transition.Child>
                            </div>
                        </div>
                    </Dialog>
                </Transition>

                {/* 등록 확인 모달 */}
                <CheckModal isOpen={isCreateScheduleModalOpen} onClose={() => setIsCreateScheduleModalOpen(false)} onConfirm={CreateEvent} type="create" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isUpdateScheduleModalOpen} onClose={() => setIsUpdateScheduleModalOpen(false)} onConfirm={UpdateEvent} type="update" />

                {/* 수정 확인 모달 */}
                <CheckModal isOpen={isDeleteScheduleModalOpen} onClose={() => setIsDeleteScheduleModalOpen(false)} onConfirm={DeleteEvent} type="delete" />

                <LoadingDialog isLoading={isLoading} />
                
            </div>
        </>
    );
};

export default EventListTable;
