'use client';
import { UpdateFormButton, ListFormButton, CreateFormButton, PreviouslyButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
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
    CreateCmsStdScheduleSchema, CreateCmsStdScheduleType,
    UpdateCmsStdScheduleDetailSchema, UpdateCmsStdScheduleDetailType,
    UpdateCmsStdScheduleDetail_Nositecode2or3_Schema, UpdateCmsStdScheduleDetail_Nositecode2or3_Type
} from '@/types/apps/majorEvent/schema';
import { StdScheduleRequest, StdSchedulesRequest, UpdateStdScheduleDetailRequest, UpdateStdScheduleRequest } from '@/types/parameters';
import { StdSchedule, StdScheduleResponse } from '@/types/portals/types';
import { Dialog, Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoadingDialog from '@/components/common/form/Loading';
import { useRouter } from 'next/navigation';

type SiteProp = {
    siteCodeId: number;
    title: string;
};

const defaultValueSchedule = {
    stdScheduleId: 1,
    siteCodeId: 1,
    siteNameEng: '',
    siteNameKr: '',
    relatedOrg: '',
    title: '',
    potShowFlag: 'Y',
    startDate: new Date().toISOString().split(".")[0],
    endDate: new Date().toISOString().split(".")[0],
    summary: '',
    url: '',
};

const defaultFilters = {
    title: '',
};

let fixedFilters = defaultFilters;

const ComponentsList = ({ siteCodeId, title }: SiteProp) => {

    const router = useRouter();
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [totalRecords, setTotalRecords] = useState(0);
    const [scheduleListModal, setScheduleListModal] = useState(false);
    const [stdSchedules, setStdSchedules] = useState<StdSchedule[]>([]);
    const [formDataSchedule, setFormDataSchedule] = useState<StdScheduleResponse>(defaultValueSchedule);
    const [isCreateScheduleModalOpen, setIsCreateScheduleModalOpen] = useState(false);
    const [isUpdateScheduleModalOpen, setIsUpdateScheduleModalOpen] = useState(false);
    const [isUpdateSchedule_no2or3_ModalOpen, setIsUpdateSchedule_no2or3_ModalOpen] = useState(false);
    const [isDeleteScheduleModalOpen, setIsDeleteScheduleModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedBoardId, setSelectedBoardId] = useState(0);
    const [isEdit, setIsEdit] = useState(false);
    const [filters, setFilters] = useState(defaultFilters);

    const { postGetStdSchedules, postGetStdSchedule, postUpdateStdSchedule, postCreateStdSchedule, postUpdateStdScheduleDetail, postDeleteStdScheduleDetail } = useApiPortals();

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

    const fetchBoardData = async (page: number) => {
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

    const handleOpenDetailSchedule = async (stdScheduleId: number | null) => {
        if (stdScheduleId) {
            setIsEdit(true);
            setSelectedBoardId(stdScheduleId);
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
        
        fetchBoardData(page);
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
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating standard schedule:', error);
        }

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
            fetchBoardData(page);
        } catch (error) {
            console.log('Error updating standard schedule:', error);
        }

        handleCloseScheduleDetailModal();
        setIsLoading(false);
    };

    const deleteStdSchedule = async () => {
        setIsDeleteScheduleModalOpen(false);
        setIsLoading(true);
        
        const requestData = {
            siteCodeId: siteCodeId,
            stdScheduleId: selectedBoardId,
        };
        
        try {
            await postDeleteStdScheduleDetail(requestData);
            fetchBoardData(page);
        } catch (error) {
            console.log('Error deleting standard schedule:', error);
        }
        
        setScheduleListModal(false);
        setIsLoading(false);
    };

    const handleCloseScheduleDetailModal = () => {
        resetSchedule(defaultValueSchedule);
        setScheduleListModal(false);
        
        setTimeout(() => {
            setFilters(defaultFilters);
            setPage(1);
            setFormDataSchedule(defaultValueSchedule);
        }, 150);
    }

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };

        if (page === 1) {
            fetchBoardData(page);
        } else {
            setPage(1);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setPage(1);
    };

    const handleBack = () => {
        router.push('/apps/majorEvent');
    };


    useEffect(() => {
        fetchBoardData(page);
    }, [page]);

    useEffect(() => {
        setPage(1);
    }, [pageSize]);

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
                    <DeleteButton text="삭제" onClick={() => {setSelectedBoardId(record.stdScheduleId); setIsDeleteScheduleModalOpen(true);}} />
                    <EditButton text="수정" onClick={() => handleOpenDetailSchedule(record.stdScheduleId)} />
                </div>
            ),
        },
    ] as DataTableColumn<StdSchedule>[];

    return (
        <div className="panel mt-0">
            <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}
                additionalComponent={
                    <div className="flex gap-2">
                        <PreviouslyButton text="이전으로" onClick={handleBack} />
                        {(siteCodeId === 2 || siteCodeId === 3) && <RegisterButton onClick={() => handleOpenDetailSchedule(null)} />}
                    </div>
                } >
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
                <ListFormButton text="목록" onClick={() => router.push('/apps/majorEvent')} />
            </div>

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
                                            maxLength={300}
                                            error={scheduleErrors?.title?.message}
                                            required={!(siteCodeId !=2 && siteCodeId != 3)}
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
                                                setFormDataSchedule({ ...formDataSchedule, potShowFlag: value });
                                                setScheduleValue('potShowFlag', value);
                                            }}
                                            error={scheduleErrors?.potShowFlag?.message}
                                            required
                                        />

                                        <FormField.Input
                                            label="링크"
                                            id="url"
                                            value={formDataSchedule.url}
                                            maxLength={2000}
                                            onChange={(e) => {
                                                setFormDataSchedule({ ...formDataSchedule, url: e.target.value });
                                                setScheduleValue('url', e.target.value);
                                            }}
                                            required={!(siteCodeId !=2 && siteCodeId != 3)}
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
                                            required={!(siteCodeId !=2 && siteCodeId != 3)}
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

            <CheckModal isOpen={isUpdateSchedule_no2or3_ModalOpen} onClose={() => setIsUpdateSchedule_no2or3_ModalOpen(false)} onConfirm={updateStdSchedule_No_Sitecode2or3} type="update" />
            <CheckModal isOpen={isUpdateScheduleModalOpen} onClose={() => setIsUpdateScheduleModalOpen(false)} onConfirm={updateStdSchedule} type="update" />
            <CheckModal isOpen={isCreateScheduleModalOpen} onClose={() => setIsCreateScheduleModalOpen(false)} onConfirm={createStdSchedule} type="create" />
            <CheckModal isOpen={isDeleteScheduleModalOpen} onClose={() => setIsDeleteScheduleModalOpen(false)} onConfirm={deleteStdSchedule} type="delete" />
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ComponentsList; 