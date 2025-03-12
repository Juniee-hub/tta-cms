'use client';
import { IRootState } from '@/store';
import { DateSelectArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Dialog, Select, Transition } from '@headlessui/react';
import { DataTable, DataTableColumn } from 'mantine-datatable';
import { Fragment, use, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

import { CreateFormButton, ListFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { FormField } from '@/components/common/form/FormField';
import CheckModal from '@/components/common/modal/check-modal';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    CreateScheduleRequestDTO,
    GetCnsutAppRequestDTO,
    GetCnsutCompListRequestDTO,
    GetCnsutExpertsRequestDTO,
    GetSchedulesDetailRequestDTO,
    GetSchedulesRequestDTO,
    GetSchedulesStatisticsRequestDTO,
    GetSelectCompCnstListRequestDTO,
} from '@/types/advisorySystem/parameters';
import { CnstComps, CnsutApps, GetSchedulesStatisticsResponse, RecognizedExperts, Schedules, SchedulesDetails, SelectCompCnsts, TotalExperts } from '@/types/advisorySystem/types';
import { CreateCmsScheduleSchema, CreateCmsScheduleType } from '@/types/apps/ict-advisory-system/consult-schedule/schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { EditButton } from '@/components/common/datatable/button';
import { AdvisoryCount } from '../static-common/advisory-count/advisory-count';
import DataTableWrapper from '@/components/common/datatable/data-table';

const currentYear = new Date().getFullYear();

const yearOptions = [...Array(currentYear - 2010 + 1)]
    .map((_, i) => {
        const year = currentYear - i;
        return { label: `${year}년`, value: year };
    });

const monthOptions = [...Array(12)]
    .map((_, i) => {
        const month = i + 1;
        return { label: `${month}월`, value: month };
    });


const ConsultScheduleListTable = () => {
    const [modal, setModal] = useState(false); // 자문일정추가
    const [modal2, setModal2] = useState(false); // 자문일정상세
    const [modal3, setModal3] = useState(false); // 전문가 선택
    const [modal4, setModal4] = useState(false); // 기업 선택, 수정필요
    const [modal5, setModal5] = useState(false); // 기업 자문 신청 주제 선택
    const [viewList, setViewList] = useState(false);

    const [events, setEvents] = useState<any>([]);
    const [page, setPage] = useState(1);
    const PAGE_SIZES = [10, 20, 30, 50, 100];
    const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
    const [schedules, setSchedules] = useState<Schedules[]>([]);
    const [totalRecords, setTotalRecords] = useState(0);

    const [pageDetail, setPageDetail] = useState(1);
    const PAGE_SIZES_DETAIL = [10, 20, 30, 50, 100];
    const [pageSizeDetail, setPageSizeDetail] = useState(PAGE_SIZES_DETAIL[0]);
    const [schedulesDetail, setSchedulesDetail] = useState<SchedulesDetails[]>([]);
    const [totalRecordsDetail, setTotalRecordsDetail] = useState(0);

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

    const [pageRecognizedExpertsList, setPageRecognizedExpertsList] = useState(1);
    const PAGE_SIZES_RECOGNIZED_EXPERTS_LIST = [10, 20, 30, 50, 100];
    const [pageSizeRecognizedExpertsList, setPageSizeRecognizedExpertsList] = useState(PAGE_SIZES_RECOGNIZED_EXPERTS_LIST[0]);
    const [recognizedExpertsList, setRecognizedExpertsList] = useState<RecognizedExperts[]>([]); //추천 전문가 리스트, 수정필요.
    const [totalRecordsRecognizedExpertsList, setTotalRecordsRecognizedExpertsList] = useState(0);

    const [selectedExpert, setSelectedExpert] = useState<TotalExperts | RecognizedExperts | null>(null);

    const [statistics, setStatistics] = useState<GetSchedulesStatisticsResponse | null>(null);

    const [cnsutSchedule, setCnsutSchedule] = useState<CreateScheduleRequestDTO>({
        cnsutId: 0,
        title: '',
        stdScheduleStart: '',
        startTime: '00:00',
        endTime: '00:00',
        launchFlag: 'N',
        place: '',
        expertId: '',
    });

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined); // 메인 캘린더

    const now = new Date();
    const getYear = (dt: Date) => {
        let year = dt.getFullYear();
        const str = year.toString();
        return str;
    };
    const getMonth = (dt: Date, add: number = 0) => {
        let month = dt.getMonth() + 1 + add;
        const str = (month < 10 ? '0' + month : month).toString();
        return str;
    };
    const getDate = (dt: Date) => {
        let date = dt.getDate();
        const str = (date < 10 ? '0' + date : date).toString();
        return str;
    };

    const formatDate = (date: Date) => {
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        return date.toLocaleDateString('ko-KR', options);
    };

    const {
        postGetSchedules,
        postGetSchedulesDetail,
        postGetCnsutCompList,
        postGetSelectCompCnstList,
        postCreateSchedule,
        postGetCnsutApp,
        postGetCnsutExperts,
        postGetRecognizedExperts,
        postGetSchedulesStatistics,
        postSchedulesDownloadPDF,
        postSchedulesDownloadExcel,
    } = useApiAdvisorySystem();

    const CompCols = [{ accessor: 'compName', title: '기업이름' }];

    const ExpertCols = [{ accessor: 'expertName', title: '전문가이름' }];

    const [compSearchType, setCompSearchType] = useState<any>('');
    const [compSearch, setCompSearch] = useState('');
    const [expertSearchType, setExpertSearchType] = useState<any>('');
    const [expertSearch, setExpertSearch] = useState('');
    const [recognizedExpertSearchType, setRecognizedExpertSearchType] = useState<any>('');
    const [recognizedExpertSearch, setRecognizedExpertSearch] = useState('');

    const [adminId, setAdminId] = useState<string>('');
    const [year, setYear] = useState<string | number>(getYear(now));
    const [month, setMonth] = useState<string | number>(getMonth(now));
    const [date, setDate] = useState<string>(getDate(now));
    const [errorsCustom, setErrorsCustom] = useState<Record<string, string>>({});

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const {
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<CreateCmsScheduleType>({
        resolver: zodResolver(CreateCmsScheduleSchema),
        defaultValues: cnsutSchedule,
        mode: 'onSubmit',
        reValidateMode: 'onSubmit',
    });

    const fetchSchedulesData = async (strYear = year, strMonth = month) => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: adminId,
            year: Number(strYear),
            month: Number(strMonth),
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
                    backgroundColor: 'blue',
                    textColor: 'white',
                    // className: 'gray-200'
                };
            });
            setEvents(events);
            console.log(events);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSchedulesListData = async () => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: adminId,
            year: Number(year),
            month: Number(month),
        };

        try {
            const response = await postGetSchedules(reqDTO, page - 1, pageSize);
            setSchedules(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const fetchSchedulesDetailData = async (date: string) => {
        let reqDTO: GetSchedulesDetailRequestDTO = {
            date: date,
        };

        try {
            const response = await postGetSchedulesDetail(reqDTO);
            setSchedulesDetail(response);
            // setTotalRecordsDetails(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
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
            console.error('Error:', error);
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
            console.error('Error:', error);
        }
    };

    const fetchCnsutAppData = async (cnsutId: number) => {
        let reqDTO: GetCnsutAppRequestDTO = {
            cnsutId: cnsutId,
        };

        try {
            const response = await postGetCnsutApp(reqDTO);
            setCnsutApp(response.content[0]);
        } catch (error) {
            console.error('Error:', error);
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

        console.log(reqDTO);

        try {
            const response = await postGetCnsutExperts(reqDTO, pageExpertsList - 1, pageSizeExpertsList);
            setExpertsList(response.content);
            setTotalRecordsExpertsList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };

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
            console.error('Error:', error);
        }
    };

    const fetchSchedulesStatisticsData = async (strYear = year, strMonth = month) => {
        let reqDTO: GetSchedulesStatisticsRequestDTO = {
            year: Number(strYear),
            month: Number(strMonth),
        };

        try {
            const response = await postGetSchedulesStatistics(reqDTO);
            setStatistics(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleInputChange = (e: any) => {
        const { id, value } = e.target;
        setCnsutSchedule((prev) => ({ ...prev, [id]: value }));
    };

    const onSubmit = handleSubmit((data) => {
        // if (cnsutSchedule.launchFlag !== 'Y') {
        //     setErrorsCustom((prev) => ({
        //         ...prev,
        //         launchFlag: '체크박스를 선택해주세요!',
        //     }));
        //     return;
        // }

        setIsCreateModalOpen(true);
    }, (errors) => {
        console.log('errors', errors);
    });

    const updatePostCreateSchedule = async () => {
        setCnsutSchedule((prev) => {
            const updatedSchedule = {
                ...prev,
                cnsutId: selectCompCnst?.cnsutId || prev.cnsutId,
                expertId: selectedExpert?.expertId || '',
                stdScheduleStart: selectedDate?.toISOString().split('T')[0] || '',
            };

            return updatedSchedule;
        });
    };

    const handleSetToday = () => {
        setDate(getDate(now));
        setYear(getYear(now));
        setMonth(getMonth(now));
    };

    const handleSetSelectedDate = (dateInfo: DateSelectArg) => {
        setSelectedDate(dateInfo.start);
        fetchSchedulesDetailData(dateInfo.startStr);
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
        setCnsutSchedule((prev) => {
            const updatedSchedule = { ...prev, cnsutId: comp.compId };
            return updatedSchedule;
        });

        setValue('cnsutId', comp.compId, { shouldValidate: true });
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
    };

    const handleCreateSchedule = async () => {
        try {
            const response = await postCreateSchedule(cnsutSchedule);

            setModal(false);
            setIsCreateModalOpen(false);

            handleInitCnsutSchedule();
            setSelectedCnsutComp(null);
            setSelectCompCnst(null);
            setSelectedExpert(null);

            if (viewList) {
                fetchSchedulesListData();
            } else {
                fetchSchedulesData();
            }
        } catch (error) {
            console.error('Lỗi khi tạo lịch trình:', error);
        }
    };

    const handleCreateCancelSchedule = () => {
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setSelectedExpert(null);
        setModal(false);
        handleInitCnsutSchedule();
        if (viewList) {
            fetchSchedulesListData();
        } else {
            fetchSchedulesData();
        }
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
        setCnsutSchedule({
            cnsutId: 0,
            title: '',
            stdScheduleStart: '',
            startTime: '00:00',
            endTime: '00:00',
            launchFlag: 'N',
            place: '',
            expertId: '',
        });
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
        setCnsutSchedule((prev) => ({
            ...prev,
            expertId: String(selectedExpert?.expertId),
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
            year: Number(year),
            month: Number(month),
        };

        try {
            const response = await postSchedulesDownloadPDF(reqDTO);
            const blob = new Blob([response], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${year}-${month} 자문일정.pdf`;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadExcel = async () => {
        let reqDTO: GetSchedulesStatisticsRequestDTO = {
            year: Number(year),
            month: Number(month),
        };

        try {
            const response = await postSchedulesDownloadExcel(reqDTO);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${year}-${month} 자문일정.xlsx`;
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    // useEffect(() => {
    //     if (viewList) {
    //         fetchSchedulesListData();
    //         fetchSchedulesStatisticsData();
    //     } else {
    //         fetchSchedulesData();
    //         fetchSchedulesStatisticsData();
    //     }
    // }, [viewList, page]);

    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
        } else {
            fetchSchedulesData();
        }
    }, [year, month]);

    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
        }
    }, [viewList, page]);

    useEffect(() => {
        fetchCnsutCompListData();
    }, [pageCnsutCompList]);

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
    }, [setModal4]);

    useEffect(() => {
        fetchSelectCompCnstListData();
    }, [pageSelectCompCnstList]);

    useEffect(() => {
        setExpertSearch('');
        setRecognizedExpertSearch('');
    }, [setModal3]);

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
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.title}
                </div>
            ),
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
        },
    ] as DataTableColumn<Schedules>[];

    const columns2 = [
        {
            accessor: 'expertName',
            title: '전문가 이름',
            width: 150,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.expertName}
                </div>
            ),
        },
        {
            accessor: 'techMainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words text-center">
                    {row.techMainCateList?.map((item, index) => (
                        <span key={index}>{item.mainCateNm}</span>
                    )) || '데이터 없음'}
                </div>
            ),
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
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.expertName}
                </div>
            ),
        },
        {
            accessor: 'techMainCateList',
            title: '전문분야',
            width: 300,
            textAlign: 'center',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words text-center">
                    {row.techMainCateList?.map((item, index) => (
                        <span key={index}>{item.mainCateNm}</span>
                    )) || '데이터 없음'}
                </div>
            ),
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
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.compName}
                </div>
            ),
        },
        {
            accessor: 'check',
            title: '선택',
            width: 100,
            textAlign: 'center',
            render: (row) => (
                <div className="flex justify-center">
                    <EditButton text="선택" onClick={() => handleSelectCnstComp(row)} />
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
            textAlign: 'left',
            render: (row) => (
                <div className="whitespace-pre-wrap break-words">
                    {row.applicationTitle}
                </div>
            ),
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

    return (
        <div>
            <div className="panel mb-5">
                <div className="flex w-full flex-col gap-4 md:flex-row md:gap-6">
                    <div className="md:w-3/4">
                        {/* 추후 사용 예정 */}
                        {/* <div className="flex gap-2">
                            <CreateFormButton type="button" text="담당관리자" />
                            <ListFormButton type="button" text="연도별" />
                            <ListFormButton type="button" text="월별" />
                        </div> */}
                    </div>

                    <AdvisoryCount selectedDate={selectedDate} year={year} month={month} statistics={statistics} />

                </div>
                <div className="my-4">
                    <CreateFormButton type="button" text={viewList ? '캘린더로 보기' : '리스트로 보기'} onClick={() => setViewList(!viewList)} />
                </div>

                {viewList && (
                    <div>
                        <div className="mb-4 flex items-center justify-center gap-4">
                            <button
                                onClick={() => {
                                    const newDate = new Date(Number(year), Number(month) - 2, 1);
                                    const newYear = newDate.getFullYear();
                                    const newMonth = newDate.getMonth() + 1;

                                    // 년도 범위 체크 (2010년 ~ 현재년도)
                                    if (newYear >= 2010 && newYear <= new Date().getFullYear()) {
                                        setYear(newYear);
                                        setMonth(newMonth);
                                    }
                                }}
                                className="rounded p-2 hover:bg-gray-100"
                            >
                                <span>
                                    <IconArrowLeft />
                                </span>
                            </button>

                            <div className="flex items-center gap-2">
                                <select
                                    value={year}
                                    onChange={(e) => setYear(Number(e.target.value))}
                                    className="rounded border p-2 text-lg"
                                >
                                    {yearOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    value={month}
                                    onChange={(e) => setMonth(Number(e.target.value))}
                                    className="rounded border p-2 text-lg"
                                >
                                    {monthOptions.map((option) => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button
                                onClick={() => {
                                    const newDate = new Date(Number(year), Number(month), 1);
                                    const newYear = newDate.getFullYear();
                                    const newMonth = newDate.getMonth() + 1;

                                    // 년도 범위 체크 (2010년 ~ 현재년도)
                                    if (newYear >= 2010 && newYear <= new Date().getFullYear()) {
                                        setYear(newYear);
                                        setMonth(newMonth);
                                    }
                                }}
                                className="rounded p-2 hover:bg-gray-100"
                            >
                                <span>
                                    <IconArrowRight />
                                </span>
                            </button>
                        </div>
                    </div>
                )}

                {viewList ? (
                    <DataTableWrapper data={schedules} columns={columns1} totalRecords={totalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />
                ) : (
                    <div className="calendar-wrapper cursor-pointer">
                        <FullCalendar
                            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                            initialView="dayGridMonth"
                            locale="ko"
                            editable={true}
                            dayMaxEvents={true}
                            selectable={true}
                            events={events}
                            droppable={false}
                            select={(info) => {
                                handleSetSelectedDate(info);
                            }}
                            showNonCurrentDates={true}
                            eventBackgroundColor="#808080"
                            eventBorderColor="#e5e7eb"
                            eventTextColor="#000000"
                            eventColor="#ffffff"
                            height="auto"
                            datesSet={(dateInfo) => {
                                const newDate = new Date(dateInfo.start); // 새로운 시작 날짜
                                newDate.setDate(newDate.getDate() + 15); // 15일 더하기
                                setYear(getYear(newDate)); // 년도 업데이트
                                setMonth(getMonth(newDate)); // 월 업데이트
                                fetchSchedulesData(getYear(newDate), getMonth(newDate)); // 새로운 데이터 가져오기
                                fetchSchedulesStatisticsData(getYear(newDate), getMonth(newDate));
                            }}
                            headerToolbar={{
                                start: '',
                                center: 'title',
                                right: 'prev,next',
                            }}
                        />
                    </div>
                )}
                <div className="mt-4 flex justify-end gap-2">
                    <SecondaryFormButton type="button" text="다운로드" onClick={viewList ? handleDownloadExcel : handleDownloadPDF} />
                    <CreateFormButton
                        type="button"
                        text="자문 일정 추가"
                        onClick={() => {
                            setModal(true);
                            handleInitCnsutSchedule();
                        }}
                    />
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton
                                        handleCloseModal={() => {
                                            setModal2(false);
                                            setSchedulesDetail([]);
                                        }}
                                    />
                                    <ModalTitle title="자문일정 상세" />
                                    <>
                                        {/* {' '} */}
                                        <div className="pt-4">
                                            <div className="flex items-center justify-center py-4 text-2xl font-semibold">자문 일정 정보 요약</div>
                                            {/* <h1>{selectedDate ? formatDate(selectedDate) : '날짜를 선택하세요'}</h1> */}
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
                                        </div>
                                    </>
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
                    onClose={() => {
                        setModal(false);
                        setSelectedCnsutComp(null);
                        setSelectCompCnst(null);
                        setSelectedExpert(null);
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
                                    <ModalCloseButton handleCloseModal={handleCreateCancelSchedule} />
                                    <ModalTitle title="자문 일정 추가" />
                                    <>
                                        <div className="pt-4">
                                            {/* <h1 className="mb-6 text-center text-2xl font-bold">자문 일정 추가</h1> */}
                                            <form onSubmit={onSubmit}>
                                                <div className="items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input
                                                        label="기업명"
                                                        id="cnsutId"
                                                        value={selectedCnsutComp?.compName}
                                                        error={errors.cnsutId?.message}
                                                        required
                                                        maxLength={100}
                                                        className="pointer-events-none w-full"
                                                    />
                                                    <CreateFormButton type="button" text="찾아보기" className="tta-btn tta-btn--md tta-btn-primary text-nowrap" onClick={handleSearchCnstCompList} />
                                                </div>
                                                <div className="items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input label="신청주제" id="title" value={selectCompCnst?.applicationTitle} maxLength={100} className="pointer-events-none w-full" />

                                                    {/* <button type="button" className="tta-btn tta-btn--md tta-btn-primary text-nowrap" onClick={handleSearchCompCnstList} disabled={!selectedCnsutComp}>
                                                        찾아보기
                                                    </button> */}
                                                    <CreateFormButton
                                                        type="button"
                                                        text="찾아보기"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={handleSearchCompCnstList}
                                                        disabled={!selectedCnsutComp}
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
                                                    maxLength={100}
                                                />
                                                <div className="mb-4 items-start justify-between gap-4 sm:flex">
                                                    <label htmlFor="date" className="w-[6.25rem] shrink-0 pt-2">
                                                        자문일정 <span className="text-red-500">*</span>
                                                    </label>
                                                    <div className="flex grow flex-col">
                                                        <Flatpickr
                                                            options={{ dateFormat: 'Y-m-d' }}
                                                            className={`form-input w-60 ${errors.stdScheduleStart ? 'border-red-500' : ''}`}
                                                            onChange={(date) => setValue('stdScheduleStart', date[0]?.toISOString().split('T')[0] || '')}
                                                            placeholder="자문일정 선택"
                                                        />
                                                        {errors.stdScheduleStart && <p className="text-sm text-red-500">{errors.stdScheduleStart.message}</p>}
                                                    </div>
                                                </div>

                                                <FormField.DatePicker
                                                    label="자문일정"
                                                    value={cnsutSchedule.stdScheduleStart}
                                                    onChange={(date) => {
                                                        const dateObj = date.split('T')[0];
                                                        setCnsutSchedule((prev) => ({
                                                            ...prev,
                                                            stdScheduleStart: dateObj,
                                                        }));
                                                    }}
                                                    error={errors.stdScheduleStart?.message}
                                                    required
                                                />

                                                <div className="mb-4 items-center justify-start gap-4 sm:flex">
                                                    <label htmlFor="date" className="w-[6.25rem] shrink-0 pt-2">
                                                        자문시간 <span className="text-red-500">*</span>
                                                    </label>
                                                    {/* Start Time */}
                                                    <div className="flex items-center space-x-1">
                                                        <select
                                                            className={`rounded border p-2 ${errorsCustom.startTime ? 'border-red-500' : ''}`}
                                                            onChange={(e) => {
                                                                const selectedHour = e.target.value;
                                                                const newStartTime = `${selectedHour}:${cnsutSchedule.startTime.split(':')[1]}`;
                                                                handleChangeCnsutSchedule('startTime', newStartTime);
                                                            }}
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
                                                            onChange={(e) => {
                                                                const selectedMinute = e.target.value;
                                                                const newStartTime = `${cnsutSchedule.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`;
                                                                handleChangeCnsutSchedule('startTime', newStartTime);
                                                            }}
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
                                                            onChange={(e) => {
                                                                const selectedHour = e.target.value;
                                                                const newEndTime = `${selectedHour}:${cnsutSchedule.endTime.split(':')[1]}`;
                                                                handleChangeCnsutSchedule('endTime', newEndTime);
                                                            }}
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
                                                            onChange={(e) => {
                                                                const selectedMinute = e.target.value;
                                                                const newEndTime = `${cnsutSchedule.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}`;
                                                                handleChangeCnsutSchedule('endTime', newEndTime);
                                                            }}
                                                        >
                                                            {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                <option key={v}>{v.toString().padStart(2, '0')}</option>
                                                            ))}
                                                        </select>
                                                        <span>분</span>
                                                    </div>
                                                    <label className="flex items-center gap-4">
                                                        <span>
                                                            점심시간 포함 <span className="text-red-500">*</span>
                                                        </span>
                                                        <input
                                                            type="checkbox"
                                                            name="group3"
                                                            className={`mr-2 h-4 w-4`}
                                                            checked={cnsutSchedule.launchFlag === 'Y'}
                                                            onChange={(e) => {
                                                                const isChecked = e.target.checked ? 'Y' : 'N';
                                                                setCnsutSchedule((prev) => ({
                                                                    ...prev,
                                                                    launchFlag: isChecked,
                                                                }));
                                                            }}
                                                        />
                                                    </label>
                                                </div>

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
                                                />

                                                <div className="mb-8 items-start justify-between gap-5 sm:flex md:gap-4">
                                                    <FormField.Input
                                                        label="전문가"
                                                        id="expertName"
                                                        value={selectedExpert?.expertName}
                                                        error={errors.expertId?.message}
                                                        required
                                                        maxLength={100}
                                                        className="pointer-events-none w-full"
                                                        count={false}
                                                    />

                                                    {/* <button type="button" className="tta-btn tta-btn--md tta-btn-primary text-nowrap" onClick={handleSearchExpertsList}>
                                                        찾아보기
                                                    </button> */}
                                                    <CreateFormButton
                                                        type="button"
                                                        text="찾아보기"
                                                        className="tta-btn tta-btn--md tta-btn-primary text-nowrap"
                                                        onClick={handleSearchExpertsList}
                                                        // disabled={!selectCompCnst}
                                                    />
                                                </div>
                                                <div className="mt-4 flex items-center justify-end gap-2">
                                                    <ListFormButton type="button" onClick={handleCreateCancelSchedule} />
                                                    <CreateFormButton type="submit" onClick={() => setIsSubmitted(true)} />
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
                                            <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center relative z-10">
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
                                            <div className="datatables">
                                                <DataTable
                                                    className="table-hover whitespace-nowrap"
                                                    withTableBorder={true}
                                                    withColumnBorders
                                                    striped
                                                    highlightOnHover
                                                    records={recognizedExpertsList}
                                                    noRecordsText="등록된 데이터가 없습니다."
                                                    columns={[
                                                        {
                                                            accessor: 'expertName',
                                                            title: '전문가 이름',
                                                            sortable: false,
                                                            textAlign: 'center',
                                                        },
                                                        {
                                                            accessor: 'techMainCateList',
                                                            title: '전문분야',
                                                            sortable: false,
                                                            textAlign: 'center',
                                                            render: (row) => (
                                                                <div className="flex justify-center">
                                                                    {row.techMainCateList.map((item, index) => (
                                                                        <span key={index}>{item.mainCateNm}</span>
                                                                    ))}
                                                                </div>
                                                            ),
                                                        },
                                                        {
                                                            accessor: 'check',
                                                            title: '선택',
                                                            sortable: false,
                                                            textAlign: 'center',
                                                            render: (row) => (
                                                                <div className="flex justify-center">
                                                                    {/* <button className="tta-btn tta-btn--sm tta-btn-primary" onClick={() => handleSelectExpert(row)}>
                                                                        선택
                                                                    </button> */}
                                                                    <EditButton text="선택" onClick={() => handleSelectExpert(row)} />
                                                                </div>
                                                            ),
                                                        },
                                                    ]}
                                                    totalRecords={totalRecordsRecognizedExpertsList}
                                                    recordsPerPage={pageSizeRecognizedExpertsList}
                                                    page={pageRecognizedExpertsList}
                                                    onPageChange={(p) => setPageRecognizedExpertsList(p)}
                                                    minHeight={250}
                                                    paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                                                    paginationWithEdges
                                                    paginationActiveBackgroundColor="blue"
                                                    getPaginationControlProps={(control) => ({
                                                        onClick: () => {
                                                            if (control === 'first') setPageRecognizedExpertsList(1);
                                                            else if (control === 'last') setPageRecognizedExpertsList(Math.ceil(totalRecordsRecognizedExpertsList / pageSizeRecognizedExpertsList));
                                                        },
                                                    })}
                                                />
                                            </div>

                                            <DataTableWrapper data={recognizedExpertsList} columns={columns2} totalRecords={totalRecordsRecognizedExpertsList} page={pageRecognizedExpertsList} pageSize={pageSizeRecognizedExpertsList} onPageChange={(p) => setPageRecognizedExpertsList(p)}/>

                                            <div className="pt-4">
                                                <h3 className="mb-2 font-bold">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center relative z-10">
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
                                                <DataTableWrapper data={expertsList} columns={columns3} totalRecords={totalRecordsExpertsList} page={pageExpertsList} pageSize={pageSizeExpertsList} onPageChange={(p) => setPageExpertsList(p)}/>

                                            </div>

                                            <div className="mt-4 flex items-center justify-end">
                                                {/* <button
                                                    className="tta-btn tta-btn--md tta-btn-primary"
                                                    onClick={() => {
                                                        handleSelectCancelExpert();
                                                    }}
                                                >
                                                    취소
                                                </button> */}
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
                                                <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center relative z-10">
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

                                                <DataTableWrapper data={cnsutCompList} columns={columns4} totalRecords={totalRecordsCnsutCompList} page={pageCnsutCompList} pageSize={pageSizeCnsutCompList} onPageChange={(p) => setPageCnsutCompList(p)}/>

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

                                            <DataTableWrapper data={selectCompCnstList} columns={columns5} totalRecords={totalRecordsSelectCompCnstList} page={pageSelectCompCnstList} pageSize={pageSizeSelectCompCnstList} onPageChange={(p) => setPageSelectCompCnstList(p)}/>
                                  
                                        </div>
                                    </>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            <CheckModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onConfirm={handleCreateSchedule} type="create" />
        </div>
    );
};

export default ConsultScheduleListTable;
