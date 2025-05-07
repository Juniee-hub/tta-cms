'use client';
import { IRootState } from '@/store';
import { DayCellContentArg } from '@fullcalendar/core';
import koLocale from '@fullcalendar/core/locales/ko';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Dialog, Transition } from '@headlessui/react';
import dayjs from 'dayjs';
import { DataTableColumn } from 'mantine-datatable';
import { Fragment, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { CreateFormButton, ListFormButton, SecondaryFormButton, UpdateFormButton } from '@/components/common/button/form';
import { DeleteButton, EditButton } from '@/components/common/datatable/button';
import DataTableWrapper from '@/components/common/datatable/data-table';
import { FormField } from '@/components/common/form/FormField';
import LoadingDialog from '@/components/common/form/Loading';
import CheckModal from '@/components/common/modal/check-modal';
import SearchFilter from '@/components/common/search/search-form';
import { SelectFilter } from '@/components/common/search/select-filter';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    CreateScheduleRequestDTO,
    DeleteCnsutSchedulesRequestDTO,
    GetAdminsRequestDTO,
    GetCnsutAppRequestDTO,
    GetCnsutCompListRequestDTO,
    GetCnsutExpertsRequestDTO,
    GetScheduleRequestDTO,
    GetSchedulesDetailRequestDTO,
    GetSchedulesRequestDTO,
    GetSchedulesStatisticsRequestDTO,
    GetSelectCompCnstListRequestDTO,
    UpdateCnsutSchedulesRequestDTO,
} from '@/types/advisorySystem/parameters';
import {
    Admins,
    CnstComps,
    CnsutApps,
    GetScheduleResponse,
    GetSchedulesStatisticsResponse,
    RecognizedExperts,
    Schedules,
    SchedulesDetail,
    SelectCompCnsts,
    TotalExperts,
} from '@/types/advisorySystem/types';
import { CreateCmsScheduleSchema, UpdateCmsScheduleSchema } from '@/types/apps/ict-advisory-system/consult-schedule/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { AdvisoryCount } from '../static-common/advisory-count/advisory-count';
import { cnsutMethodOptions } from '@/utils/option';

const currentYear = new Date().getFullYear();

const yearOptions = [...Array(currentYear - 1980 + 1)].map((_, i) => {
    const year = currentYear - i;
    return { title: `${year}년`, accessor: year.toString() };
});

const monthOptions = [...Array(12)].map((_, i) => {
    const month = i + 1;
    return { title: `${month}월`, accessor: month.toString() };
});

const defaultCnsutSchedule: CreateScheduleRequestDTO & GetScheduleResponse = {
    cnsutId: 0,
    scheduleId: 0,
    compId: 0,
    compNm: '',
    applicationTitle: '',
    title: '',
    stdScheduleStart: '',
    startTime: '00:00',
    endTime: '00:00',
    launchFlag: 'N',
    lunchFlag: 'N',
    place: '',
    expertId: 0,
    expertName: '',
    potShowFlag: 'N',
    progressStatus: 0,
    progressStatusName: '',
    type: 0,
    cnsutFee: 0,
    typeCd: 0,
    typeNm: '',
};

const defaultFilters = {
    adminId: '',
    year: new Date().getFullYear().toString(),
    month: (new Date().getMonth() + 1).toString(),
};

let fixedFilters = defaultFilters;

const ConsultScheduleListTable = () => {
    const [modal, setModal] = useState(false); // 자문일정추가
    const [modal2, setModal2] = useState(false); // 자문일정상세
    const [modal3, setModal3] = useState(false); // 전문가 선택
    const [modal4, setModal4] = useState(false); // 기업 선택, 수정필요
    const [modal5, setModal5] = useState(false); // 기업 자문 신청 주제 선택
    const [viewList, setViewList] = useState(false);
    const [isEdit, setIsEdit] = useState(false);

    const [events, setEvents] = useState<any>([]);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [schedules, setSchedules] = useState<Schedules[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [pageSchedulesDetail, setPageSchedulesDetail] = useState(1);
    const PAGE_SIZES_SCHEDULES_DETAIL = [10, 20, 30, 50, 100];
    const [pageSizeSchedulesDetail, setPageSizeSchedulesDetail] = useState(PAGE_SIZES_SCHEDULES_DETAIL[0]);
    const [schedulesDetail, setSchedulesDetail] = useState<SchedulesDetail[]>([]);
    const [totalRecordsSchedulesDetail, setTotalRecordsSchedulesDetail] = useState(0);

    const [pageCnsutCompList, setPageCnsutCompList] = useState(1);
    const PAGE_SIZES_CNSUT_COMP_LIST = [10, 20, 30, 50, 100];
    const [pageSizeCnsutCompList, setPageSizeCnsutCompList] = useState(PAGE_SIZES_CNSUT_COMP_LIST[0]);
    const [cnsutCompList, setCnsutCompList] = useState<CnstComps[]>([]);
    const [totalRecordsCnsutCompList, setTotalRecordsCnsutCompList] = useState(0);
    const [selectedCnsutComp, setSelectedCnsutComp] = useState<CnstComps | null>(null);

    const [pageSelectCompCnstList, setPageSelectCompCnstList] = useState(1);
    const PAGE_SIZES_SELECT_COMP_CNSUT_LIST = [10, 20, 30, 50, 100];
    const [pageSizeSelectCompCnstList, setPageSizeSelectCompCnstList] = useState(PAGE_SIZES_SELECT_COMP_CNSUT_LIST[0]);
    const [selectCompCnstList, setSelectCompCnstList] = useState<SelectCompCnsts[]>([]);
    const [totalRecordsSelectCompCnstList, setTotalRecordsSelectCompCnstList] = useState(0);
    const [selectCompCnst, setSelectCompCnst] = useState<SelectCompCnsts | null>(null);
    const [cnsutApp, setCnsutApp] = useState<CnsutApps | null>(null);

    const [pageExpertsList, setPageExpertsList] = useState(1);
    const PAGE_SIZES_EXPERTS_LIST = [10, 20, 30, 50, 100];
    const [pageSizeExpertsList, setPageSizeExpertsList] = useState(PAGE_SIZES_EXPERTS_LIST[0]);
    const [expertsList, setExpertsList] = useState<TotalExperts[]>([]);
    const [totalRecordsExpertsList, setTotalRecordsExpertsList] = useState(0);
    const [defaultAdminsList, setDefaultAdminsList] = useState<Admins[]>([]);

    const [pageRecognizedExpertsList, setPageRecognizedExpertsList] = useState(1);
    const PAGE_SIZES_RECOGNIZED_EXPERTS_LIST = [10, 20, 30, 50, 100];
    const [pageSizeRecognizedExpertsList, setPageSizeRecognizedExpertsList] = useState(PAGE_SIZES_RECOGNIZED_EXPERTS_LIST[0]);
    const [recognizedExpertsList, setRecognizedExpertsList] = useState<RecognizedExperts[]>([]); //추천 전문가 리스트, 수정필요.
    const [totalRecordsRecognizedExpertsList, setTotalRecordsRecognizedExpertsList] = useState(0);

    const [selectedExpert, setSelectedExpert] = useState<TotalExperts | RecognizedExperts | null>(null);

    const [statistics, setStatistics] = useState<GetSchedulesStatisticsResponse | null>(null);

    const [cnsutSchedule, setCnsutSchedule] = useState<CreateScheduleRequestDTO & GetScheduleResponse>(defaultCnsutSchedule);

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined); // 메인 캘린더

    // const now = new Date();
    // const getYear = (dt: Date) => {
    //     let year = dt.getFullYear();
    //     const str = year.toString();
    //     return str;
    // };
    // const getMonth = (dt: Date, add: number = 0) => {
    //     let month = dt.getMonth() + 1 + add;
    //     const str = (month < 10 ? '0' + month : month).toString();
    //     return str;
    // };
    // const getDate = (dt: Date) => {
    //     let date = dt.getDate();
    //     const str = (date < 10 ? '0' + date : date).toString();
    //     return str;
    // };

    // const formatDate = (date: Date) => {
    //     const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    //     return date.toLocaleDateString('ko-KR', options);
    // };

    const {
        postGetSchedules,
        postGetSchedulesDetail,
        postGetCnsutCompList,
        postGetSelectCompCnstList,
        postCreateSchedule,
        postGetCnsutApp,
        postGetCnsutExperts,
        postGetAdminsAll,
        postGetRecognizedExperts,
        postGetSchedulesStatistics,
        postSchedulesDownloadPDF,
        postSchedulesDownloadExcel,
        postUpdateCnsutSchedules,
        postDeleteCnsutSchedules,
        postGetSchedule,
    } = useApiAdvisorySystem();

    const CompCols = [{ accessor: 'compName', title: '기업이름' }];

    const ExpertCols = [{ accessor: 'expertName', title: '전문가이름' }];

    const [compSearchType, setCompSearchType] = useState<any>('');
    const [compSearch, setCompSearch] = useState('');
    const [expertSearchType, setExpertSearchType] = useState<any>('');
    const [expertSearch, setExpertSearch] = useState('');
    const [recognizedExpertSearchType, setRecognizedExpertSearchType] = useState<any>('');
    const [recognizedExpertSearch, setRecognizedExpertSearch] = useState('');

    // const [adminId, setAdminId] = useState<string>('');
    // const [year, setYear] = useState<string | number>(getYear(now));
    // const [month, setMonth] = useState<string | number>(getMonth(now));
    // const [date, setDate] = useState<string>(getDate(now));
    const [errorsCustom, setErrorsCustom] = useState<Record<string, string>>({});
    // const [calendarKey, setCalendarKey] = useState(0);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteSchedule, setDeleteSchedule] = useState<number>(0);
    const [deleteCnsut, setDeleteCnsut] = useState<number>(0);

    const [isLoading, setIsLoading] = useState(false);

    const [filters, setFilters] = useState(defaultFilters);

    const [isSubmitted, setIsSubmitted] = useState(false);
    const {
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
    } = useForm<CreateScheduleRequestDTO & GetScheduleResponse>({
        resolver: zodResolver(isEdit ? UpdateCmsScheduleSchema : (CreateCmsScheduleSchema as any)),
        defaultValues: defaultCnsutSchedule,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchSchedulesData = async () => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: fixedFilters.adminId,
            year: Number(fixedFilters.year),
            month: Number(fixedFilters.month),
        };

        try {
            const response = await postGetSchedules(reqDTO, 0, 1000);
            setSchedules(response.content);

            const events = response.content.map((item) => {
                return {
                    id: item.rowNum,
                    title: item.title,
                    start: item.startDate,
                    end: item.endDate,
                    editable: false,
                    overlap: false,
                    display: 'block',
                    backgroundColor: '#4CAF50',
                    textColor: 'white',
                    // className: 'gray-200'
                };
            });
            setEvents(events);
            //console.log(events);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fixedFilters = defaultFilters;
        fixedFilters.adminId = '';
        fixedFilters.year = new Date().getFullYear().toString();
        fixedFilters.month = (new Date().getMonth() + 1).toString();
        fetchSchedulesData();
    }, []);


    const fetchSchedulesListData = async () => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: fixedFilters.adminId,
            year: Number(fixedFilters.year),
            month: Number(fixedFilters.month),
        };

        try {
            const response = await postGetSchedules(reqDTO, page - 1, pageSize);
            setSchedules(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchSchedulesDetailData = async (date: string) => {
        let reqDTO: GetSchedulesDetailRequestDTO = {
            date: date,
        };

        try {
            const response = await postGetSchedulesDetail(reqDTO, pageSchedulesDetail - 1, pageSizeSchedulesDetail);
            setSchedulesDetail(response.content);
            setTotalRecordsSchedulesDetail(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchCnsutCompListData = async () => {
        let reqDTO: GetCnsutCompListRequestDTO = {
            compName: compSearch,
        };

        try {
            const response = await postGetCnsutCompList(reqDTO, pageCnsutCompList - 1, pageSizeCnsutCompList);
            setCnsutCompList(response.content);
            setTotalRecordsCnsutCompList(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchSelectCompCnstListData = async () => {
        let reqDTO: GetSelectCompCnstListRequestDTO = {
            compId: selectedCnsutComp?.compId || 0,
        };
        try {
            const response = await postGetSelectCompCnstList(reqDTO, pageSelectCompCnstList - 1, pageSizeSelectCompCnstList);
            setSelectCompCnstList(response.content);
            setTotalRecordsSelectCompCnstList(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchCnsutAppData = async (cnsutId: number) => {
        let reqDTO: GetCnsutAppRequestDTO = {
            cnsutId: cnsutId,
        } as any;

        try {
            const response = await postGetCnsutApp(reqDTO);
            setCnsutApp(response.content[0]);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchCnsutExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [
                {
                    mainCateId: 1,
                    subCateId: 1,
                },
            ],
            expertName: expertSearch,
        };

        if (cnsutApp && cnsutApp.cnsutCateResDTOList) {
            // reqDTO.cateList = cnsutApp.cnsutCateResDTOList.map(item => ({
            //     mainCateId: item.cate,
            //     subCateId: null,
            // }));
            reqDTO.cateList = [];
        }

        //console.log(reqDTO);

        try {
            const response = await postGetCnsutExperts(reqDTO, pageExpertsList - 1, pageSizeExpertsList);
            setExpertsList(response.content);
            setTotalRecordsExpertsList(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchCnsutAdminDefaultData = async () => {
        let reqDTO: GetAdminsRequestDTO = {
            adminId: '',
            department: '',
            phoneNumber: '',
        };

        try {
            const response = await postGetAdminsAll(reqDTO);
            setDefaultAdminsList(response.content);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        fetchCnsutAdminDefaultData();
    }, []);

    const fetchCnsutRecognizedExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [],
            expertName: recognizedExpertSearch,
        };

        if (cnsutApp && cnsutApp.mainTechInfoList && cnsutApp.mainTechInfoList.length > 0) {
            reqDTO.cateList = cnsutApp.mainTechInfoList.map((item) => ({
                mainCateId: item.mainCateCd,
                subCateId: item.subTechInfoList[0].subCateCd,
            }));
        }

        try {
            const response = await postGetRecognizedExperts(reqDTO, pageRecognizedExpertsList - 1, pageSizeRecognizedExpertsList);
            setRecognizedExpertsList(response.content);
            setTotalRecordsRecognizedExpertsList(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const fetchSchedulesStatisticsData = async (strYear = fixedFilters.year, strMonth = fixedFilters.month) => {
        let reqDTO: GetSchedulesStatisticsRequestDTO = {
            year: typeof strYear === 'number' ? strYear : Number(strYear),
            month: typeof strMonth === 'number' ? strMonth : Number(strMonth),
        };

        try {
            const response = await postGetSchedulesStatistics(reqDTO);
            setStatistics(response);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setCnsutSchedule((prev) => ({ ...prev, [id]: value }));
    };

    const onSubmit = handleSubmit(
        (data) => {
            // if (cnsutSchedule.launchFlag !== 'Y') {
            //     setErrorsCustom((prev) => ({
            //         ...prev,
            //         launchFlag: '체크박스를 선택해주세요!',
            //     }));
            //     return;
            // }

            if (isEdit) {
                setIsUpdateModalOpen(true);
            } else {
                setIsCreateModalOpen(true);
            }
        },
        (errors) => {
            console.log('errors', errors);
        }
    );

    // const updatePostCreateSchedule = async () => {
    //     setCnsutSchedule((prev) => {
    //         const updatedSchedule = {
    //             ...prev,
    //             cnsutId: selectCompCnst?.cnsutId || prev.cnsutId,
    //             expertId: selectedExpert?.expertId || '',
    //             stdScheduleStart: selectedDate?.toISOString().split('T')[0] || '',
    //         };

    //         return updatedSchedule;
    //     });
    // };

    // const handleSetToday = () => {
    //     setDate(getDate(now));
    //     setYear(getYear(now));
    //     setMonth(getMonth(now));
    // };

    // const handleSetSelectedDate = async (dateInfo: DateSelectArg) => {
    //     await fetchSchedulesDetailData(dateInfo.startStr);
    //     setSelectedDate(dateInfo.start);
    //     setModal2(true);
    // };

    const handleSetSelectedDate2 = async (date: string) => {
        await fetchSchedulesDetailData(date);
        setModal2(true);
    };

    const handleSearchCnstCompList = () => {
        setCompSearch('');
        setPageCnsutCompList(1);
        fetchCnsutCompListData();
        setModal4(true);
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setSelectedExpert(null);
    };

    const handleSelectCnstComp = (comp: CnstComps) => {
        setSelectedCnsutComp(comp);
        setCompSearch('');
        setPageCnsutCompList(1);
        setModal4(false);
        // setCnsutSchedule((prev) => {
        //     const updatedSchedule = { ...prev, cnsutId: comp.compId };
        //     return updatedSchedule;
        // });

        // setValue('cnsutId', comp.compId, { shouldValidate: true });
    };

    const handleSelectCancelCnstComp = () => {
        setSelectedCnsutComp(null);
        setModal4(false);
        setCompSearch('');
        setPageCnsutCompList(1);
    };

    const handleSearchCompCnstList = () => {
        fetchSelectCompCnstListData();
        setPageSelectCompCnstList(1);
        setModal5(true);
    };

    const handleSelectCompCnst = (compCnst: SelectCompCnsts) => {
        setSelectCompCnst(compCnst);
        fetchCnsutAppData(compCnst.cnsutId);
        setPageCnsutCompList(1);
        setModal5(false);

        setCnsutSchedule((prev) => {
            const updatedSchedule = { ...prev, cnsutId: compCnst.cnsutId };
            return updatedSchedule;
        });

        setValue('cnsutId', compCnst.cnsutId);
    };

    const calculateConsultTime = (startTime: string, endTime: string) => {
        const [startHour, startMinute] = startTime.split(':').map(Number);
        const [endHour, endMinute] = endTime.split(':').map(Number);
        
        const startTotalMinutes = startHour * 60 + startMinute;
        const endTotalMinutes = endHour * 60 + endMinute;

        const diffMinutes = endTotalMinutes - startTotalMinutes;

        const hours = Math.floor(diffMinutes / 60);

        return hours;
    }

    const calculateConsultFee = useCallback((startTime: string, endTime: string, type: number=cnsutSchedule.type) => {
        // 시간 문자열을 분으로 변환
        const hours = calculateConsultTime(startTime, endTime);

        let fee = 0;
        
        if (type === 723) { // 대면자문
            if (hours === 1) {
                fee = 200000; // 1시간: 200,000원
            } else if (hours >= 2 && hours <= 4) {
                fee = 200000 + (hours - 1) * 150000; // 2~4시간: 첫 1시간 200,000원 + 추가 시간당 150,000원
            } else if (hours > 4) {
                fee = 200000 + (hours - 1) * 150000; // 4시간 초과시에도 4시간까지만 계산
            }
        } else if (type === 724) { // 서면자문
            fee = 100000; // 서면자문: 1건당 100,000원
        }

        // 시간이 변경될 때마다 비용 업데이트
        setCnsutSchedule((prev) => ({
            ...prev,
            cnsutFee: fee
        }));
        setValue('cnsutFee', fee);
    }, [cnsutSchedule.type]);

    const handleChangeType = useCallback((value: string) => {
        setCnsutSchedule((prev) => ({
            ...prev,
            type: Number(value)
        }));
        setValue('type', Number(value));
        calculateConsultFee(cnsutSchedule.startTime, cnsutSchedule.endTime, Number(value));
    }, [cnsutSchedule.startTime, cnsutSchedule.endTime]);

    const handleCreateSchedule = async () => {
        setIsCreateModalOpen(false);
        setIsLoading(true);

        try {
            await postCreateSchedule(cnsutSchedule as CreateScheduleRequestDTO);
            handleCloseScheduleModal();
        } catch (error) {
            console.log('Error create schedule:', error);
        }
        setIsLoading(false);
    };

    const handleCloseScheduleModal = async () => {
        setModal(false);

        setTimeout(async () => {
            if (viewList) {
                await fetchSchedulesListData();
            } else {
                await fetchSchedulesData();
            }
            await fetchSchedulesDetailData(selectedDate?.toISOString().split('T')[0] || '');

            setSelectedCnsutComp(null);
            setSelectCompCnst(null);
            setSelectedExpert(null);
            // handleInitCnsutSchedule();
            setCnsutSchedule(defaultCnsutSchedule);
            setIsEdit(false);
            reset(defaultCnsutSchedule);
        }, 100);
    };

    const handleUpdateSchedule = async () => {
        setIsUpdateModalOpen(false);
        setIsLoading(true);


        const reqDTO: UpdateCnsutSchedulesRequestDTO = {
            scheduleId: cnsutSchedule.scheduleId,
            cnsutId: cnsutSchedule.cnsutId,
            title: cnsutSchedule.title,
            stdScheduleStart: cnsutSchedule.stdScheduleStart,
            startTime: cnsutSchedule.startTime,
            endTime: cnsutSchedule.endTime,
            place: cnsutSchedule.place,
            expertId: cnsutSchedule.expertId,
            potShowFlag: cnsutSchedule.potShowFlag,
            lunchFlag: cnsutSchedule.lunchFlag,
            type: cnsutSchedule.type,
            cnsutFee: cnsutSchedule.cnsutFee,
        };

        try {
            await postUpdateCnsutSchedules(reqDTO);
        } catch (error) {
            console.log('Error update schedule:', error);
        }
        setIsLoading(false);
        handleCloseScheduleModal();
    };

    const handleDeleteSchedule = async () => {
        setIsDeleteModalOpen(false);
        setIsLoading(true);

        const reqDTO: DeleteCnsutSchedulesRequestDTO = {
            cnsutId: deleteCnsut,
            scheduleId: deleteSchedule,
        };

        if (viewList) {
            await postDeleteCnsutSchedules(reqDTO);
            await fetchSchedulesListData();
        } else {
            await postDeleteCnsutSchedules(reqDTO);
            await fetchSchedulesData();
            await fetchSchedulesDetailData(selectedDate?.toISOString().split('T')[0] || '');
        }

        setDeleteCnsut(0);
        setDeleteSchedule(0);
        setIsLoading(false);
    };

    const handleChangeCnsutSchedule = (field, value) => {
        setCnsutSchedule((prev) => ({
            ...prev,
            [field]: value,
        }));

        setValue(field, value, { shouldValidate: isSubmitted });

        try {
            if (isSubmitted) {
                CreateCmsScheduleSchema.shape[field].parse(value);
                setErrorsCustom((prev) => {
                    const newErrors = { ...prev };
                    delete newErrors[field];
                    return newErrors;
                });
            }
        } catch (error) {
            if (error instanceof z.ZodError) {
                setErrorsCustom((prev) => ({ ...prev, [field]: error.errors[0].message }));
            }
        }
    };

    const handleInitCnsutSchedule = () => {
        setCnsutSchedule(defaultCnsutSchedule);
        reset();
        setModal(true);
    };

    const handleClickEditSchedule = async (row: Schedules | SchedulesDetail) => {
        setIsEdit(true);

        const request: GetScheduleRequestDTO = {
            scheduleId: row.scheduleId,
            cnsutId: row.cnsutId,
        };

        try {
            const response = await postGetSchedule(request);
            const newResponse = { ...response, launchFlag: response.lunchFlag === 'Y' ? 'Y' : 'N', type: response.typeCd, cnsutFee: Number(response?.cnsutFee || 0) } as any;
            setCnsutSchedule(newResponse);
            reset(newResponse);
        } catch (error) {
            console.log('Error get schedule:', error);
        }

        setModal(true);
    };

    const handleSearchExpertsList = () => {
        fetchCnsutExpertsData();
        fetchCnsutRecognizedExpertsData();
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setModal3(true);
    };

    const handleSelectExpert = (expert: TotalExperts | RecognizedExperts) => {
        setSelectedExpert(expert);
        setModal3(false);
        setExpertSearch('');
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch('');
        setCnsutSchedule((prev: any) => ({
            ...prev,
            expertId: Number(expert?.expertId),
        }));
        setValue('expertId', Number(expert.expertId), { shouldValidate: true });
    };

    const handleSelectCancelExpert = () => {
        setSelectedExpert(null);
        setModal3(false);
        setExpertSearch('');
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch('');
    };

    const handleDownloadPDF = async () => {
        let reqDTO: GetSchedulesStatisticsRequestDTO = {
            year: Number(fixedFilters.year),
            month: Number(fixedFilters.month),
        };

        setIsLoading(true);
        try {
            const response = await postSchedulesDownloadPDF(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/pdf' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = `${fixedFilters.year}-${fixedFilters.month} 자문일정.pdf`;
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const handleDownloadExcel = async () => {
        let reqDTO: GetSchedulesStatisticsRequestDTO = {
            year: Number(fixedFilters.year),
            month: Number(fixedFilters.month),
        };

        setIsLoading(true);
        try {
            const response = await postSchedulesDownloadExcel(reqDTO);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = `${fixedFilters.year}-${fixedFilters.month} 자문일정.xlsx`;
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.log('Error:', error);
        }
        setIsLoading(false);
    };

    const dayCellContent = (arg: DayCellContentArg) => {
        return arg.date.getDate().toString();
    };

    const handleDatesSet = (arg: any) => {
        const formattedTitle = dayjs(arg.view.currentStart).format('YYYY/MM');
        const calendarApi = arg.view.calendar;
        calendarApi.setOption('customButtons', {
            customTitle: {
                text: formattedTitle,
            },
        });
    };

    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
        } else {
            fetchSchedulesData();
        }
    }, [fixedFilters.year, fixedFilters.month, fixedFilters.adminId, viewList]);

    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
        }
    }, [page]);

    useEffect(() => {
        fetchCnsutCompListData();
    }, [pageCnsutCompList]);

    useEffect(() => {
        fetchCnsutRecognizedExpertsData();
    }, [pageRecognizedExpertsList]);

    useEffect(() => {
        fetchCnsutExpertsData();
    }, [pageExpertsList]);

    useEffect(() => {
        setCompSearch('');
    }, [modal4]);

    useEffect(() => {
        fetchSelectCompCnstListData();
    }, [pageSelectCompCnstList]);

    useEffect(() => {
        setExpertSearch('');
        setRecognizedExpertSearch('');
    }, [modal3]);

    // useEffect(() => {
    //     //setCalendarKey((prevKey) => prevKey + 1);
    // }, [fixedFilters.year, fixedFilters.month]);

    const columns1 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: <div style={{ textAlign: 'center' }}>자문명</div>,
            width: 350,
            textAlign: 'left',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.title}</div>,
        },
        {
            accessor: 'status',
            title: '자문기간',
            width: 250,
            textAlign: 'center',
            render: (record: any) => {
                return `${record.startDate.split('T')[0]} ~ ${record.endDate.split('T')[0]}`;
            },
        },
        {
            accessor: 'place',
            title: '자문장소',
            width: 150,
            textAlign: 'center',
            render: (record: any) => (
                <div className='whitespace-pre-wrap break-keep'>
                    {record.place}
                </div>
            )
        },
        {
            accessor: 'potShowFlag',
            title: '표출 여부',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDeleteCnsut(row.cnsutId);
                            setDeleteSchedule(row.scheduleId);
                            setIsDeleteModalOpen(true);
                        }}
                        disabled={row.progressStatusNm !== '자문진행중'}
                    />
                    <EditButton text={row.progressStatusNm === '자문진행중' ? '수정' : '상세보기'} onClick={() => handleClickEditSchedule(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Schedules>[];

    const columns2 = [
        {
            accessor: 'expertName',
            title: '전문가 이름',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.expertName}</div>,
        },
        {
            accessor: 'workPlace',
            title: '소속',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.workPlace}</div>,
        },
        {
            accessor: 'techMainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep justify-center">{row.mainCateList?.map((item, index) => <span key={index}>{item.mainCateNm}</span>) || '데이터 없음'}</div>,
        },
        {
            accessor: 'check',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<RecognizedExperts>[];

    const columns3 = [
        {
            accessor: 'expertName',
            title: '전문가 이름',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.expertName}</div>,
        },
        {
            accessor: 'workPlace',
            title: '소속',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.workPlace}</div>,
        },
        {
            accessor: 'techMainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row: any) => <div className="whitespace-pre-wrap break-keep justify-center">{row.mainCateList?.map((item, index) => <span key={index}>{item.mainCateNm}</span>) || '데이터 없음'}</div>,
        },
        {
            accessor: 'check',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<TotalExperts>[];

    const columns4 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'compName',
            title: '기업 이름',
            width: 150,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep">{row.compName}</div>,
        },
        {
            accessor: 'check',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton
                        text="선택"
                        onClick={() => {
                            handleSelectCnstComp(row);
                            setValue('compNm', row.compName);
                        }}
                    />
                </div>
            ),
        },
    ] as DataTableColumn<CnstComps>[];

    const columns5 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'applicationTitle',
            title: '자문 주제',
            width: 350,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.applicationTitle}</div>,
        },
        {
            accessor: 'check',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectCompCnst(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<SelectCompCnsts>[];

    const columns6 = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 100,
            textAlign: 'center',
        },
        {
            accessor: 'compNm',
            title: '기업명',
            width: 150,
            textAlign: 'center',
        },
        {
            accessor: 'summary',
            title: '내용 요약',
            width: 350,
            textAlign: 'center',
            render: (row) => <div className="whitespace-pre-wrap break-keep text-left">{row.summary}</div>,
        },
        {
            accessor: 'startDate',
            title: '자문일정',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="text-center">
                    {row.startDate.split('T')[0]}
                    <br />
                    {row.startTime} ~ {row.endTime}
                </div>
            ),
        },
        // {
        //     accessor: 'place',
        //     title: '자문장소',
        //     width: 100,
        //     textAlign: 'center',
        // },
        {
            accessor: 'edit',
            title: '관리',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center gap-2">
                    <DeleteButton
                        text="삭제"
                        onClick={() => {
                            setDeleteCnsut(row.cnsutId);
                            setDeleteSchedule(row.scheduleId);
                            setIsDeleteModalOpen(true);
                        }}
                        disabled={row.progressStatusNm !== "자문진행중"}
                    />
                    <EditButton text={row.progressStatusNm === '자문진행중' ? '수정' : '상세보기'} onClick={() => handleClickEditSchedule(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<SchedulesDetail>[];

    const handleSearch = () => {
        fixedFilters = {
            adminId: filters.adminId,
            year: filters.year,
            month: filters.month,
        };

        if (page === 1) {
            fetchSchedulesData();
        } else {
            setPage(1);
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        fixedFilters.adminId = '';
        fetchSchedulesData();
    };

    const calendarKey = `${fixedFilters.year}-${fixedFilters.month}`;

    return (
        <div>
            <div className="panel mb-5">
                <div className="mb-6 flex w-full flex-col gap-4 md:flex-row md:gap-6">
                    <div className="md:w-3/4">
                        <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
                            <SelectFilter
                                label="관리자"
                                options={[{ label: '전체', value: '' }, ...defaultAdminsList.map((admin) => ({ label: admin.name, value: admin.adminId }))]}
                                value={fixedFilters.adminId}
                                onChange={(value) => {
                                    setFilters({ ...filters, adminId: value });
                                    fixedFilters.adminId = value;
                                }}
                                selectMinWidth="md:w-1/3"
                                className='z-30'
                            />

                            <SelectFilter
                                label="연도"
                                options={yearOptions.map((option) => ({ label: option.title, value: option.accessor }))}
                                value={fixedFilters.year}
                                onChange={(value) => {
                                    setFilters({ ...filters, year: value });
                                    fixedFilters.year = value;
                                }}
                                selectMinWidth="md:w-1/3"
                                className='z-20'
                            />

                            <SelectFilter
                                label="월"
                                options={monthOptions.map((option) => ({ label: option.title, value: option.accessor }))}
                                value={fixedFilters.month}
                                onChange={(value) => {
                                    setFilters({ ...filters, month: value });
                                    fixedFilters.month = value;
                                }}
                                selectMinWidth="md:w-1/3"
                                className='z-10'
                            />
                        </SearchFilter>
                    </div>

                    <div className="mb-5 w-full md:w-1/4">
                        <AdvisoryCount selectedDate={selectedDate} year={fixedFilters.year} month={fixedFilters.month} statistics={statistics} />
                    </div>
                </div>

                <div className={`flex flex-row items-center justify-end md:-mb-12`}>
                    <div className="z-0 flex flex-col gap-2 md:flex-row">
                        <ListFormButton type="button" text={viewList ? '캘린더로 보기' : '리스트로 보기'} onClick={() => setViewList(!viewList)} />
                        <SecondaryFormButton type="button" text="다운로드" onClick={viewList ? handleDownloadExcel : handleDownloadPDF} />
                        <CreateFormButton
                            type="button"
                            text="자문일정 추가"
                            onClick={() => {
                                handleInitCnsutSchedule();
                            }}
                        />
                    </div>
                </div>

                <div className={`calendar-wrapper cursor-pointer ${viewList ? 'calendar-list' : ''}`}>
                    <FullCalendar
                        key={calendarKey}
                        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                        initialView="dayGridMonth"
                        locale={koLocale}
                        editable={true}
                        dayMaxEvents={true}
                        selectable={true}
                        events={events}
                        droppable={false}
                        select={(info) => {
                            const formattedDate = info.startStr ? info.startStr : '';
                            setSelectedDate(new Date(formattedDate));
                            handleSetSelectedDate2(formattedDate);
                        }}
                        eventClick={(info) => {
                            const formattedDate = info.event.startStr ? info.event.startStr.split('T')[0] : '';
                            setSelectedDate(new Date(formattedDate));
                            handleSetSelectedDate2(formattedDate);
                        }}
                        showNonCurrentDates={true}
                        eventBackgroundColor="#808080"
                        eventBorderColor="#e5e7eb"
                        eventTextColor="#000000"
                        eventColor="#ffffff"
                        height="auto"
                        initialDate={`${fixedFilters.year}-${fixedFilters.month.padStart(2, '0')}-01`}
                        datesSet={(dateInfo) => {
                            const newDate = new Date(dateInfo.start);
                            newDate.setDate(newDate.getDate() + 15);
                            const newYear = newDate.getFullYear();
                            const newMonth = newDate.getMonth() + 1;

                            // 검색 필터의 값을 먼저 업데이트
                            setFilters((prev) => ({
                                ...prev,
                                year: newYear.toString(),
                                month: newMonth.toString(),
                            }));

                            // 그 다음 fixedFilters 업데이트
                            fixedFilters.year = newYear.toString();
                            fixedFilters.month = newMonth.toString();

                            fetchSchedulesData();
                            fetchSchedulesStatisticsData();
                            handleDatesSet(dateInfo);
                        }}
                        dayCellContent={dayCellContent}
                        headerToolbar={{
                            start: 'prev,customTitle,next,today',
                            center: '',
                            end: '',
                        }}
                    />
                    <DataTableWrapper div_classname="calendar-datatable" data={schedules} columns={columns1} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />
                </div>
            </div>

            <Transition appear show={modal2} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal2}
                    onClose={() => {
                        setModal2(false);
                        setSchedulesDetail([]);
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[black]/60">
                        <div className="flex min-h-screen items-center justify-center md:px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[80rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton
                                        handleCloseModal={() => {
                                            setModal2(false);
                                            setSchedulesDetail([]);
                                        }}
                                    />
                                    <ModalTitle title="자문일정 정보 요약" />

                                    <DataTableWrapper
                                        data={schedulesDetail}
                                        columns={columns6}
                                        totalRecords={totalRecordsSchedulesDetail}
                                        page={pageSchedulesDetail}
                                        pageSize={pageSizeSchedulesDetail}
                                        onPageChange={(p) => setPageSchedulesDetail(p)}
                                    />
                                    {/* <>
                                        <table className="w-full table-auto border-collapse border bg-white">
                                            <thead>
                                                <tr className="bg-gray-200">
                                                    <th className="border border-gray-600 bg-gray-200 px-4 py-2">기업명</th>
                                                    <th className="border border-gray-600 bg-gray-200 px-4 py-2">내용 요약</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {schedulesDetail.length > 0 ? (
                                                    schedulesDetail.map((schedule, index) => (
                                                        <tr key={index}>
                                                            <td className="border px-4 py-2 text-center">{schedule.compNm}</td>
                                                            <td className="border px-4 py-2 text-left">{schedule.summary}</td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan={2} className="border px-4 py-2 text-center">
                                                            자문일정이 없습니다.
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </> */}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal} as={Fragment}>
                <Dialog
                    as="div"
                    open={modal}
                    onClose={handleCloseScheduleModal}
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
                                    <ModalCloseButton handleCloseModal={handleCloseScheduleModal} />
                                    <ModalTitle title={isEdit ? '자문일정 수정' : '자문일정 추가'} />
                                    <>
                                        <div className="pt-4">
                                            <form onSubmit={onSubmit}>
                                                <div className="items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input
                                                        label="기업명"
                                                        id="cnsutId"
                                                        value={isEdit ? cnsutSchedule.compNm : selectedCnsutComp?.compName}
                                                        onChange={(e) => {
                                                            handleInputChange(e);
                                                            setValue('compNm', e.target.value);
                                                        }}
                                                        error={errors.compNm?.message}
                                                        required
                                                        readOnly
                                                        count={false}
                                                        className="pointer-events-none w-full"
                                                        disabled={isEdit}
                                                    />
                                                    <CreateFormButton
                                                        type="button"
                                                        text="찾아보기"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={handleSearchCnstCompList}
                                                        disabled={isEdit}
                                                    />
                                                </div>
                                                <div className="items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input
                                                        label="신청주제"
                                                        id="policyName"
                                                        value={isEdit ? cnsutSchedule.title : selectCompCnst?.applicationTitle}
                                                        error={errors.cnsutId?.message}
                                                        required
                                                        readOnly
                                                        count={false}
                                                        className="pointer-events-none w-full"
                                                        disabled={isEdit}
                                                    />
                                                    <CreateFormButton
                                                        type="button"
                                                        text="찾아보기"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={handleSearchCompCnstList}
                                                        disabled={!selectedCnsutComp || isEdit}
                                                    />
                                                </div>

                                                <FormField.Input
                                                    label="자문주제"
                                                    id="title"
                                                    value={cnsutSchedule.title}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('title', e.target.value);
                                                    }}
                                                    error={errors.title?.message}
                                                    required
                                                    maxLength={300}
                                                    disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                />

                                                <FormField.DatePicker
                                                    label="자문일정"
                                                    value={cnsutSchedule.stdScheduleStart}
                                                    onChange={(date) => {
                                                        const dateObj = date.split('T')[0];
                                                        setCnsutSchedule((prev) => ({
                                                            ...prev,
                                                            stdScheduleStart: dateObj,
                                                        }));
                                                        setValue('stdScheduleStart', dateObj);
                                                    }}
                                                    error={errors.stdScheduleStart?.message}
                                                    required
                                                    disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                />

                                                <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                    <label htmlFor="date" className="w-[6.25rem] shrink-0 pt-2 font-medium">
                                                        자문시간 <span className="text-red-500">*</span>
                                                    </label>
                                                    {/* Start Time */}
                                                    <div className="flex items-center space-x-1">
                                                        <select
                                                            className={`rounded border p-2 ${errorsCustom.startTime ? 'border-red-500' : ''}`}
                                                            value={cnsutSchedule.startTime.split(':')[0]}
                                                            onChange={(e) => {
                                                                const selectedHour = e.target.value;
                                                                const newStartTime = `${selectedHour}:${cnsutSchedule.startTime.split(':')[1]}`;
                                                                handleChangeCnsutSchedule('startTime', newStartTime);
                                                                calculateConsultFee(`${selectedHour}:${cnsutSchedule.startTime.split(':')[1]}`, cnsutSchedule.endTime);

                                                            }}
                                                            disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                        >
                                                            {[...Array(24)].map((_, i) => (
                                                                <option key={i} value={i.toString().padStart(2, '0')}>
                                                                    {i.toString().padStart(2, '0')}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <span>시</span>
                                                        <select
                                                            className={`rounded border p-2 ${errorsCustom.startTime ? 'border-red-500' : ''}`}
                                                            value={cnsutSchedule.startTime.split(':')[1]}
                                                            onChange={(e) => {
                                                                const selectedMinute = e.target.value;
                                                                const newStartTime = `${cnsutSchedule.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`;
                                                                handleChangeCnsutSchedule('startTime', newStartTime);
                                                                calculateConsultFee(`${cnsutSchedule.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`, cnsutSchedule.endTime);

                                                            }}
                                                            disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                        >
                                                            {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                <option key={v}>{v.toString().padStart(2, '0')}</option>
                                                            ))}
                                                        </select>
                                                        <span>분</span>
                                                    </div>
                                                    <span>~</span>
                                                    {/* End Time */}
                                                    <div className="flex items-center space-x-1">
                                                        <select
                                                            className={`rounded border p-2 ${errorsCustom.endTime ? 'border-red-500' : ''}`}
                                                            value={cnsutSchedule.endTime.split(':')[0]}
                                                            onChange={(e) => {
                                                                const selectedHour = e.target.value;
                                                                const newEndTime = `${selectedHour}:${cnsutSchedule.endTime.split(':')[1]}`;
                                                                handleChangeCnsutSchedule('endTime', newEndTime);
                                                                calculateConsultFee(cnsutSchedule.startTime, `${selectedHour}:${cnsutSchedule.endTime.split(':')[1]}`);

                                                            }}
                                                            disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                        >
                                                            {[...Array(24)].map((_, i) => (
                                                                <option key={i} value={i.toString().padStart(2, '0')}>
                                                                    {i.toString().padStart(2, '0')}
                                                                </option>
                                                            ))}
                                                        </select>
                                                        <span>시</span>
                                                        <select
                                                            className={`rounded border p-2 ${errorsCustom.endTime ? 'border-red-500' : ''}`}
                                                            value={cnsutSchedule.endTime.split(':')[1]}
                                                            onChange={(e) => {
                                                                const selectedMinute = e.target.value;
                                                                const newEndTime = `${cnsutSchedule.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`;
                                                                handleChangeCnsutSchedule('endTime', newEndTime);
                                                                calculateConsultFee(cnsutSchedule.startTime, `${cnsutSchedule.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`);

                                                            }}
                                                            disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                        >
                                                            {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                <option key={v}>{v.toString().padStart(2, '0')}</option>
                                                            ))}
                                                        </select>
                                                        <span>분</span>
                                                    </div>
                                                    <label className="flex items-center gap-4 font-normal">
                                                        <span>
                                                            점심시간 포함 <span className="text-red-500">*</span>
                                                        </span>
                                                        <input
                                                            type="checkbox"
                                                            name="group3"
                                                            className={`mr-2 h-4 w-4`}
                                                            checked={isEdit ? cnsutSchedule.lunchFlag === 'Y' : cnsutSchedule.launchFlag === 'Y'}
                                                            onChange={(e) => {
                                                                const isChecked = e.target.checked ? 'Y' : 'N';
                                                                setCnsutSchedule((prev) => ({
                                                                    ...prev,
                                                                    launchFlag: isChecked,
                                                                    lunchFlag: isChecked,
                                                                }));
                                                            }}
                                                            disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                        />
                                                    </label>
                                                </div>

                                                <FormField.MultiRadio
                                                    label="자문방법"
                                                    name="type"
                                                    value={cnsutSchedule?.type?.toString() || ''}
                                                    options={cnsutMethodOptions}
                                                    onChange={(value) => {
                                                        handleChangeType(value);
                                                    }}
                                                    required
                                                    error={errors.type?.message}
                                                    readOnly={isEdit && cnsutSchedule.progressStatusName !== "자문진행중"}
                                                />
                                                <FormField.Input
                                                    label='자문비용'
                                                    id='cnsutFee'
                                                    value={(Number(cnsutSchedule?.cnsutFee||0) || 0).toLocaleString() + ' 원'}
                                                    count={false}
                                                    readOnly
                                                
                                                />

                                                <FormField.Input
                                                    label="자문장소"
                                                    id="place"
                                                    value={cnsutSchedule.place}
                                                    onChange={(e) => {
                                                        handleInputChange(e);
                                                        setValue('place', e.target.value);
                                                    }}
                                                    error={errors.place?.message}
                                                    required
                                                    maxLength={100}
                                                    disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                />

                                                <div className="mb-0 items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input
                                                        label="전문가"
                                                        id="expertName"
                                                        value={isEdit ? cnsutSchedule.expertName : selectedExpert?.expertName}
                                                        error={errors.expertId?.message}
                                                        required
                                                        maxLength={100}
                                                        className="pointer-events-none w-full"
                                                        count={false}
                                                        disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                    />

                                                    <CreateFormButton
                                                        type="button"
                                                        text="찾아보기"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={handleSearchExpertsList}
                                                        disabled={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                    />
                                                </div>

                                                <FormField.Radio
                                                    label="표출 여부"
                                                    name="potShowFlag"
                                                    options={[
                                                        { label: '표출', value: 'Y' },
                                                        { label: '미표출', value: 'N' },
                                                    ]}
                                                    value={cnsutSchedule.potShowFlag as 'Y' | 'N'}
                                                    onChange={(value) => {
                                                        setCnsutSchedule((prev) => ({ ...prev, potShowFlag: value }));
                                                        setValue('potShowFlag', value);
                                                    }}
                                                    required
                                                    error={errors.potShowFlag?.message}
                                                    readOnly={isEdit && cnsutSchedule.progressStatusName !== '자문진행중'}
                                                />

                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" onClick={handleCloseScheduleModal} />
                                                    {isEdit ? (
                                                        <UpdateFormButton type="submit" onClick={() => setIsSubmitted(true)} disabled={cnsutSchedule.progressStatusName !== '자문진행중'} />
                                                    ) : (
                                                        <CreateFormButton type="submit" onClick={() => setIsSubmitted(true)} />
                                                    )}
                                                </div>
                                            </form>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal3} as={Fragment}>
                <Dialog as="div" open={modal3} onClose={() => setModal3(false)}>
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
                        <div className="fixed inset-0" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleSelectCancelExpert} />
                                    <ModalTitle title="자문 일정 관리" />
                                    <>
                                        <div className="pt-4">
                                            <h3 className="mb-2 font-bold">1. 추천 전문가 목록에서 선택하기</h3>
                                            {/* <div className="mb-2 flex justify-end"> */}
                                            <div className="relative z-10 mb-4 flex flex-col gap-4 md:flex-row md:items-center">
                                                <select
                                                    className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                    value={recognizedExpertSearchType}
                                                    onChange={(e) => setRecognizedExpertSearchType(e.target.value)}
                                                >
                                                    {ExpertCols.map((col, i) => (
                                                        <option key={i} value={col.accessor}>
                                                            {col.title}
                                                        </option>
                                                    ))}
                                                </select>
                                                <input
                                                    type="text"
                                                    className="form-input rounded-md"
                                                    placeholder="검색어 입력"
                                                    value={recognizedExpertSearch}
                                                    onChange={(e) => setRecognizedExpertSearch(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Enter') {
                                                            setPageRecognizedExpertsList(1);
                                                            setRecognizedExpertSearch(recognizedExpertSearch);
                                                            fetchCnsutRecognizedExpertsData();
                                                        }
                                                    }}
                                                />

                                                <button
                                                    type="button"
                                                    className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                    onClick={() => {
                                                        setPageRecognizedExpertsList(1);
                                                        setRecognizedExpertSearch(recognizedExpertSearch);
                                                        fetchCnsutRecognizedExpertsData();
                                                    }}
                                                >
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                    </svg>
                                                    검색
                                                </button>
                                            </div>

                                            <DataTableWrapper
                                                data={recognizedExpertsList}
                                                columns={columns2}
                                                totalRecords={totalRecordsRecognizedExpertsList}
                                                page={pageRecognizedExpertsList}
                                                pageSize={pageSizeRecognizedExpertsList}
                                                onPageChange={(p) => setPageRecognizedExpertsList(p)}
                                            />

                                            <div className="pt-4">
                                                <h3 className="mb-2 font-bold">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="relative z-10 mb-4 flex flex-col gap-4 md:flex-row md:items-center">
                                                    <select
                                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                        value={expertSearchType}
                                                        onChange={(e) => setExpertSearchType(e.target.value)}
                                                    >
                                                        {ExpertCols.map((col, i) => (
                                                            <option key={i} value={col.accessor}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <input
                                                        type="text"
                                                        className="form-input rounded-md"
                                                        placeholder="검색어 입력"
                                                        value={expertSearch}
                                                        onChange={(e) => setExpertSearch(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                setPageExpertsList(1);
                                                                setExpertSearch(expertSearch);
                                                                fetchCnsutExpertsData();
                                                            }
                                                        }}
                                                    />

                                                    <button
                                                        type="button"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={() => {
                                                            setPageExpertsList(1);
                                                            setExpertSearch(expertSearch);
                                                            fetchCnsutExpertsData();
                                                        }}
                                                    >
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                        </svg>
                                                        검색
                                                    </button>
                                                </div>
                                                <DataTableWrapper
                                                    data={expertsList}
                                                    columns={columns3}
                                                    totalRecords={totalRecordsExpertsList}
                                                    page={pageExpertsList}
                                                    pageSize={pageSizeExpertsList}
                                                    onPageChange={(p) => setPageExpertsList(p)}
                                                />
                                            </div>

                                            <div className="mt-4 flex items-center justify-end">
                                                <ListFormButton
                                                    type="button"
                                                    text="취소"
                                                    onClick={() => {
                                                        handleSelectCancelExpert();
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal4} as={Fragment}>
                <Dialog as="div" open={modal4} onClose={() => setModal4(false)}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={handleSelectCancelCnstComp} />
                                    <ModalTitle title="기업 목록" />
                                    <>
                                        <div className="pt-4">
                                            <div>
                                                <h3 className="mb-2 font-bold">기업 목록에서 선택하기</h3>
                                                <div className="relative z-10 mb-4 flex flex-col gap-4 md:flex-row md:items-center">
                                                    <select
                                                        className="form-select h-10 w-full rounded-md border border-white-light bg-gray-100 px-2 text-sm text-gray-700 dark:border-[#253b5c] dark:bg-[#1b2e4b] dark:text-white-dark sm:w-[150px] sm:px-4"
                                                        value={compSearchType}
                                                        onChange={(e) => setCompSearchType(e.target.value)}
                                                    >
                                                        {CompCols.map((col, i) => (
                                                            <option key={i} value={col.accessor}>
                                                                {col.title}
                                                            </option>
                                                        ))}
                                                    </select>
                                                    <input
                                                        type="text"
                                                        className="form-input rounded-md"
                                                        placeholder="검색어 입력"
                                                        value={compSearch}
                                                        onChange={(e) => setCompSearch(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') {
                                                                setPageCnsutCompList(1);
                                                                setCompSearch(compSearch);
                                                                fetchCnsutCompListData();
                                                            }
                                                        }}
                                                    />

                                                    <button
                                                        type="button"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={() => {
                                                            setPageCnsutCompList(1);
                                                            setCompSearch(compSearch);
                                                            fetchCnsutCompListData();
                                                        }}
                                                    >
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                                        </svg>
                                                        검색
                                                    </button>
                                                </div>

                                                <DataTableWrapper
                                                    data={cnsutCompList}
                                                    columns={columns4}
                                                    totalRecords={totalRecordsCnsutCompList}
                                                    page={pageCnsutCompList}
                                                    pageSize={pageSizeCnsutCompList}
                                                    onPageChange={(p) => setPageCnsutCompList(p)}
                                                />
                                            </div>
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <Transition appear show={modal5} as={Fragment}>
                <Dialog as="div" open={modal5} onClose={() => setModal5(false)}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-4 text-black dark:text-white-dark md:p-6">
                                    <ModalCloseButton handleCloseModal={() => setModal5(false)} />
                                    <ModalTitle title="자문주제" />
                                    <>
                                        <div className="pt-4">
                                            <h3 className="mb-4 text-center text-2xl font-bold">자문주제 선택하기</h3>

                                            <DataTableWrapper
                                                data={selectCompCnstList}
                                                columns={columns5}
                                                totalRecords={totalRecordsSelectCompCnstList}
                                                page={pageSelectCompCnstList}
                                                pageSize={pageSizeSelectCompCnstList}
                                                onPageChange={(p) => setPageSelectCompCnstList(p)}
                                            />
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateSchedule} type="create" />
            <CheckModal isOpen={isUpdateModalOpen} onClose={() => setIsUpdateModalOpen(false)} onConfirm={handleUpdateSchedule} type="update" />
            <CheckModal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} onConfirm={handleDeleteSchedule} type="delete" />
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ConsultScheduleListTable;
