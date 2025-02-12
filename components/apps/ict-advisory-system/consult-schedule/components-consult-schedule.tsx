'use client';
import IconX from '@/components/icon/icon-x';
import { IRootState } from '@/store';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Dialog, Transition } from '@headlessui/react';
import 'flatpickr/dist/flatpickr.css';
import { DataTable } from 'mantine-datatable';
import { Fragment, ReactNode, useEffect, useState } from 'react';
import Flatpickr from 'react-flatpickr';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { DateSelectArg } from '@fullcalendar/core';

import { useApiAdvisorySystem } from '@/services/advisorySystem';
import {
    GetSchedulesResponse,
    SchedulesDetails,
    GetCnsutCompListResponse,
    GetSelectCompCnstListResponse,
    Schedules,
    CnstComps,
    SelectCompCnsts,
    GetCnsutAppResponse,
    CnsutApps,
    GetExpertsListResponse,
    RecognizedExperts,
    TotalExperts,
    GetSchedulesStatisticsResponse    
} from '@/types/advisorySystem/types';
import {
    GetSchedulesRequestDTO,
    GetSchedulesDetailRequestDTO, 
    GetCnsutCompListRequestDTO, 
    GetSelectCompCnstListRequestDTO, 
    CreateScheduleRequestDTO, 
    GetCnsutAppRequestDTO, 
    GetCnsutExpertsRequestDTO,
    GetSchedulesStatisticsRequestDTO
} from '@/types/advisorySystem/parameters';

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
    const [selectedCnsutComp, setSelectedCnsutComp] = useState<CnstComps|null>(null);
    
    const [pageSelectCompCnstList, setPageSelectCompCnstList] = useState(1);
    const PAGE_SIZES_SELECT_COMP_CNSUT_LIST = [10, 20, 30, 50, 100];
    const [pageSizeSelectCompCnstList, setPageSizeSelectCompCnstList] = useState(PAGE_SIZES_SELECT_COMP_CNSUT_LIST[0]);
    const [selectCompCnstList, setSelectCompCnstList] = useState<SelectCompCnsts[]>([]);
    const [totalRecordsSelectCompCnstList, setTotalRecordsSelectCompCnstList] = useState(0);
    const [selectCompCnst, setSelectCompCnst] = useState<SelectCompCnsts|null>(null);
    const [cnsutApp, setCnsutApp] = useState<CnsutApps|null>(null);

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
    
    const [selectedExpert, setSelectedExpert] = useState<TotalExperts|RecognizedExperts|null>(null);

    const [statistics, setStatistics] = useState<GetSchedulesStatisticsResponse|null>(null);
    
    const [cnsutSchedule, setCnsutSchedule] = useState<CreateScheduleRequestDTO>({
        cnsutId: 0,
        title: "",
        stdScheduleStart: "",
        startTime: "00:00",
        endTime: "00:00",
        launchFlag: "N",
        place: "",
        expertId: "",
    });

    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined); // 메인 캘린더

    const now = new Date();
    const getYear = (dt: Date) => {
        let year = dt.getFullYear();
        const str = (year).toString();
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

    const CompCols = [
        { accessor: 'compName', title: '기업이름' },
    ];

    const ExpertCols = [
        { accessor: 'expertName', title: '전문가이름' },
    ];

    const [compSearchType, setCompSearchType] = useState<any>('');
    const [compSearch, setCompSearch] = useState('');
    const [expertSearchType, setExpertSearchType] = useState<any>('');
    const [expertSearch, setExpertSearch] = useState('');
    const [recognizedExpertSearchType, setRecognizedExpertSearchType] = useState<any>('');
    const [recognizedExpertSearch, setRecognizedExpertSearch] = useState('');


    const [adminId, setAdminId] = useState<string>('');
    const [year, setYear] = useState<string>(getYear(now));
    const [month, setMonth] = useState<string>(getMonth(now));
    const [date, setDate] = useState<string>(getDate(now));

    const fetchSchedulesData = async (strYear=year, strMonth=month) => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: adminId,
            year: strYear,
            month: strMonth,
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
                    display: "block",
                    backgroundColor: "blue",
                    textColor: "white",
                    // className: 'gray-200'
                }
            });
            setEvents(events);
            console.log(events);
            
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const fetchSchedulesListData = async () => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: adminId,
            year: year,
            month: month,
        };
        
        try {
            const response = await postGetSchedules(reqDTO, page-1, pageSize);
            setSchedules(response.content);
            setTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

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
    }  

    const fetchCnsutCompListData = async () => {
        let reqDTO: GetCnsutCompListRequestDTO = {
            compName: compSearch,
        };

        try {
            const response = await postGetCnsutCompList(reqDTO, pageCnsutCompList-1, pageSizeCnsutCompList);
            setCnsutCompList(response.content);
            setTotalRecordsCnsutCompList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const fetchSelectCompCnstListData = async () => {
        let reqDTO: GetSelectCompCnstListRequestDTO = {
            compId: selectedCnsutComp?.compId || 0,
        };
        try {
            const response = await postGetSelectCompCnstList(reqDTO, pageSelectCompCnstList-1, pageSizeSelectCompCnstList);
            setSelectCompCnstList(response.content);
            setTotalRecordsSelectCompCnstList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const fetchCnsutAppData = async () => {
        let reqDTO: GetCnsutAppRequestDTO = {
            cnsutId: selectCompCnst?.cnsutId || 0,
        };

        try {
            const response = await postGetCnsutApp(reqDTO);
            setCnsutApp(response.content[0]);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCnsutExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [],
            expertName: expertSearch,
        };

        if (cnsutApp && cnsutApp.cnsutCateResDTOList) {
            reqDTO.cateList = cnsutApp.cnsutCateResDTOList.map(item => ({
                mainCateId: item.cate,
                subCateId: null,
            }));
        }

        console.log(reqDTO);

        try {
            const response = await postGetCnsutExperts(reqDTO, pageExpertsList-1, pageSizeExpertsList);
            setExpertsList(response.content);
            setTotalRecordsExpertsList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchCnsutRecognizedExpertsData = async () => {
        let reqDTO: GetCnsutExpertsRequestDTO = {
            cateList: [],
            expertName: recognizedExpertSearch,
        };

        if (cnsutApp && cnsutApp.cnsutCateResDTOList) {
            reqDTO.cateList = cnsutApp.cnsutCateResDTOList.map(item => ({
                mainCateId: item.cate,
                subCateId: null,
            }));
        }

        console.log(reqDTO);

        try {
            const response = await postGetRecognizedExperts(reqDTO, pageRecognizedExpertsList-1, pageSizeRecognizedExpertsList);
            setRecognizedExpertsList(response.content);
            setTotalRecordsRecognizedExpertsList(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    const fetchSchedulesStatisticsData = async (strYear=year, strMonth=month) => {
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
    }  

    const updatePostCreateSchedule = async () => {
        let reqDTO: CreateScheduleRequestDTO = cnsutSchedule;
        reqDTO.cnsutId = selectCompCnst?.cnsutId || 0;
        reqDTO.expertId = selectedExpert?.expertId || '';

        try {
            const response = await postCreateSchedule(reqDTO);
        } catch (error) {
            console.error('Error:', error);
        }
    }   

    const handleSetToday = () => {
        setDate(getDate(now));
        setYear(getYear(now));
        setMonth(getMonth(now));
    }

    const handleSetSelectedDate = (dateInfo: DateSelectArg) => {
        setSelectedDate(dateInfo.start);
        fetchSchedulesDetailData(dateInfo.startStr);
        setModal2(true);
    }   

    const handleSearchCnstCompList = () => {
        setCompSearch("");
        setPageCnsutCompList(1);
        fetchCnsutCompListData();
        setModal4(true);
    }   
    
    const handleSelectCnstComp = (comp: CnstComps) => {
        setSelectedCnsutComp(comp);
        setCompSearch("");
        setPageCnsutCompList(1);
        setModal4(false);
    }

    const handleSelectCancelCnstComp = () => {
        setSelectedCnsutComp(null);
        setModal4(false);
        setCompSearch("");
        setPageCnsutCompList(1);
    }   
    
    const handleSearchCompCnstList = () => {
        fetchSelectCompCnstListData();
        setPageSelectCompCnstList(1);
        setModal5(true);
    }   
    
    const handleSelectCompCnst = (compCnst: SelectCompCnsts) => {
        setSelectCompCnst(compCnst);
        fetchCnsutAppData();
        setPageCnsutCompList(1);
        setModal5(false);
    }   

    const handleCreateSchedule = () => {
        updatePostCreateSchedule();
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setSelectedExpert(null);
        setModal(false);
    }

    const handleCreateCancelSchedule = () => {
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setSelectedExpert(null);
        setModal(false);
        handleInitCnsutSchedule();
    }

    const handleChangeCnsutSchedule = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCnsutSchedule(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    }

    const handleInitCnsutSchedule = () => {
        setCnsutSchedule({
            cnsutId: 0,
            title: "",
            stdScheduleStart: "",
            startTime: "00:00",
            endTime: "00:00",
            launchFlag: "N",
            place: "",
            expertId: "",
        });
    }

    const handleSearchExpertsList = () => {
        fetchCnsutExpertsData();
        fetchCnsutRecognizedExpertsData();
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setModal3(true);
    }   

    const handleSelectExpert = (expert: TotalExperts|RecognizedExperts) => {
        setSelectedExpert(expert);
        setModal3(false);
        setExpertSearch("");
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch("");
    }

    const handleSelectCancelExpert = () => {
        setSelectedExpert(null);
        setModal3(false);
        setExpertSearch("");
        setPageExpertsList(1);
        setPageRecognizedExpertsList(1);
        setExpertSearchType(null);
        setRecognizedExpertSearchType(null);
        setRecognizedExpertSearch("");
    }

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
    }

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
    }

    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
            fetchSchedulesStatisticsData();
        } else {
            fetchSchedulesData();
            fetchSchedulesStatisticsData();
        }
    }, [viewList]);

    useEffect(() => {
        fetchCnsutCompListData();
    }, [pageCnsutCompList]);

    useEffect(() => {
        setCompSearch("");
    }, [setModal4]);
    
    useEffect(() => {
        fetchSelectCompCnstListData();
    }, [pageSelectCompCnstList]);
    
    useEffect(() => {
        setExpertSearch("");
        setRecognizedExpertSearch("");
    }, [setModal3]);
    
    useEffect(() => {
        if (selectedCnsutComp) {
            fetchCnsutExpertsData();
        }
    }, [pageExpertsList]);
    
    useEffect(() => {
        if (selectedCnsutComp) {
            fetchCnsutRecognizedExpertsData();
        }
    }, [pageRecognizedExpertsList]);
    
    return (
        <div>
            <div className="panel mb-5">
                <div className="flex w-full flex-col gap-4 md:flex-row md:gap-6">
                    <div className="w-full">
                        <div className="flex">
                            <button className="btn bg-blue-600 text-white px-4 py-2 rounded">담당관리자</button>
                            <button className="btn btn-outline-primary px-4 py-2 rounded">연도별</button>
                            <button className="btn btn-outline-primary px-4 py-2 rounded">월별</button>
                        </div>
                    </div>
                    <div className="lg:min-w-[17rem] max-w-[200px]">
                        <table className="table-auto border-collapse border border-gray-400 bg-white">
                            <div className="ml-2 flex items-center justify-end py-2 text-base font-semibold whitespace-nowrap">
                                {selectedDate ? getYear(selectedDate) : year}년 {selectedDate ? getMonth(selectedDate) : month}월 자문횟수요약
                            </div>
                            <tbody>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">업체수</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.companies}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">자문완료</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.completion}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">집중자문</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.intensive}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">표준특허자문</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.standard}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">단기자문</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.shortTerm}</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">기타</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">{statistics?.etc}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="mb-4">
                    <button className="btn btn-outline-primary px-4 py-2 rounded" onClick={() => setViewList(!viewList)}>
                        {viewList ? '캘린더로 보기' : '리스트로 보기'}
                    </button>
                </div>
                
                {viewList ? (
                    <div className="datatables">
                        <DataTable
                            className="table-hover whitespace-nowrap"
                            withTableBorder={true}
                            withColumnBorders
                            striped
                            highlightOnHover
                            records={schedules}
                            noRecordsText="등록된 데이터가 없습니다."
                            columns={[
                                {
                                    accessor: 'rowNum',
                                    title: '번호',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'title',
                                    title: '자문명',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                                {
                                    accessor: 'status',
                                    title: '자문기간',
                                    sortable: false,
                                    textAlign: 'center',
                                    render: (record: any) => {
                                        return `${record.startDate} ~ ${record.endDate}`;
                                    },
                                },
                                {
                                    accessor: 'place',
                                    title: '자문장소',
                                    sortable: false,
                                    textAlign: 'center',
                                },
                            ]}
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={setPage}
                            onRecordsPerPageChange={setPageSize}
                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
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
                        />
                    </div>
                )}
                <div className="flex gap-2 justify-end mt-4">
                    <button className="btn btn-primary px-4 py-2 rounded" onClick={() => {
                        setModal(true);
                        handleInitCnsutSchedule();
                    }}>자문일정추가</button>
                    <button className="btn btn-primary px-4 py-2 rounded" onClick={viewList ? handleDownloadExcel : handleDownloadPDF}>
                        다운로드
                    </button>
                </div>
            </div>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal2(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        {' '}
                                        <div className="py-20">
                                            <div className="flex items-center justify-center py-2 text-2xl font-semibold">자문일정정보 요약</div>
                                            <h1>{selectedDate ? formatDate(new Date(selectedDate.startStr)) : '날짜를 선택하세요'}</h1>
                                            <table className="table-auto border-collapse border border-gray-400 bg-white">
                                                <tbody>
                                                    {schedulesDetail.length > 0 ? (
                                                        schedulesDetail.map((schedule, index) => (
                                                            <tr key={index}>
                                                                <td className="border border-gray-400 px-4">{schedule.compNm}</td>
                                                                <td className="border border-gray-400 px-4">{schedule.summary}</td>
                                                            </tr>
                                                        ))
                                                    ) : (
                                                        <tr>
                                                            <td colSpan={2} className="border border-gray-400 px-4 text-center">자문일정이 없습니다.</td>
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
                <Dialog as="div" open={modal} onClose={() => setModal(false)}>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="py-20">
                                            <h1 className="mb-6 text-center text-2xl font-bold">자문일정추가</h1>
                                            <form>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        기업명
                                                    </label>
                                                    <input 
                                                        id="policyName" 
                                                        type="text" 
                                                        className="form-input" 
                                                        placeholder="기업목록 선택" 
                                                        value={selectedCnsutComp?.compName || ''}
                                                    />
                                                    <button 
                                                        type="button" 
                                                        className="btn btn-primary text-nowrap  text-white" 
                                                        onClick={handleSearchCnstCompList}
                                                    >
                                                        찾아보기
                                                    </button>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        신청주제
                                                    </label>
                                                    <input 
                                                        id="policyName" 
                                                        type="text" 
                                                        className="form-input" 
                                                        placeholder="신청주제 선택" 
                                                        value={selectCompCnst?.applicationTitle || ''}
                                                    />
                                                    <button 
                                                        type="button" 
                                                        className="btn btn-primary text-nowrap  text-white" 
                                                        onClick={handleSearchCompCnstList}
                                                        disabled={!selectedCnsutComp}
                                                    >
                                                        찾아보기
                                                    </button>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        자문주제
                                                    </label>
                                                    <input 
                                                        id="title" 
                                                        type="text" 
                                                        name="title"
                                                        className="form-input" 
                                                        placeholder="자문주제 입력"
                                                        // value={}
                                                        onChange={(e) => handleChangeCnsutSchedule(e)}
                                                    />
                                                </div>
                                                <div className="mb-4 items-center justify-start gap-10 sm:flex">
                                                    <label htmlFor="date" className="w-24 shrink-0 font-semibold sm:w-32">
                                                        자문일정
                                                    </label>
                                                    <div className="flex gap-2">
                                                        <Flatpickr
                                                            value={selectedDate}
                                                            options={{ 
                                                                dateFormat: 'Y-m-d', 
                                                                position: isRtl ? 'auto right' : 'auto left',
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
                                                            className="form-input w-40"
                                                            onChange={(date) => {
                                                                setCnsutSchedule(prev => ({
                                                                    ...prev,
                                                                    stdScheduleStart: new Date(date[0].getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                                                                }));
                                                            }}
                                                            placeholder="자문일정 선택"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="mb-4 items-center justify-start gap-10 sm:flex">
                                                    <label htmlFor="date" className="w-24 shrink-0 font-semibold sm:w-32">
                                                        자문시간
                                                    </label>
                                                    {/* Start Time */}
                                                    <div className="flex items-center space-x-1">
                                                        <select className="rounded border p-2" onChange={(e) => {
                                                            const selectedHour = e.target.value;
                                                            setCnsutSchedule(prev => ({
                                                                ...prev,
                                                                startTime: `${selectedHour}:${prev.startTime.split(':')[1]}` // 시간 설정
                                                            }));
                                                        }}>
                                                            {[...Array(24)].map((_, i) => (
                                                                <option key={i} value={i.toString().padStart(2, '0')}>{i.toString().padStart(2, '0')}</option>
                                                            ))}
                                                        </select>
                                                        <span>시</span>
                                                        <select className="rounded border p-2" onChange={(e) => {
                                                            const selectedMinute = e.target.value;
                                                            setCnsutSchedule(prev => ({
                                                                ...prev,
                                                                startTime: `${prev.startTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}` // 분 설정
                                                            }));
                                                        }}>
                                                            {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                <option key={v}>{v.toString().padStart(2, '0')}</option> // 두 자리로 포맷팅
                                                            ))}
                                                        </select>
                                                        <span>분</span>
                                                    </div>
                                                    <span>~</span>
                                                    {/* End Time */}
                                                    <div className="flex items-center space-x-1">
                                                        <select className="rounded border p-2" onChange={(e) => {
                                                            const selectedHour = e.target.value;
                                                            setCnsutSchedule(prev => ({
                                                                ...prev,
                                                                endTime: `${selectedHour}:${prev.endTime.split(':')[1]}` // 시간 설정
                                                            }));
                                                        }}>
                                                            {[...Array(24)].map((_, i) => (
                                                                <option key={i} value={i.toString().padStart(2, '0')}>{i.toString().padStart(2, '0')}</option>
                                                            ))}
                                                        </select>
                                                        <span>시</span>
                                                        <select className="rounded border p-2" onChange={(e) => {
                                                            const selectedMinute = e.target.value;
                                                            setCnsutSchedule(prev => ({
                                                                ...prev,
                                                                endTime: `${prev.endTime.split(':')[0]}:${selectedMinute.padStart(2, '0')}` // 분 설정
                                                            }));
                                                        }}>
                                                            {[0, 10, 20, 30, 40, 50].map((v) => (
                                                                <option key={v}>{v.toString().padStart(2, '0')}</option> // 두 자리로 포맷팅
                                                            ))}
                                                        </select>
                                                        <span>분</span>
                                                    </div>
                                                    <label className="flex items-center gap-4">
                                                        <span>점심시간 포함</span>
                                                        <input 
                                                            type="checkbox" 
                                                            name="group3" 
                                                            className="mr-2 h-4 w-4" 
                                                            onChange={(e) => {
                                                                setCnsutSchedule(prev => ({
                                                                    ...prev,
                                                                    launchFlag: e.target.checked ? "Y" : "N"
                                                                }));
                                                            }} 
                                                        />
                                                    </label>
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        자문장소
                                                    </label>
                                                    <input 
                                                        id="place" 
                                                        type="text" 
                                                        name="place"
                                                        className="form-input" 
                                                        placeholder="자문장소 입력"
                                                        // value={}
                                                        onChange={(e) => handleChangeCnsutSchedule(e)}
                                                    />
                                                </div>
                                                <div className="mb-10 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        전문가
                                                    </label>
                                                    <input 
                                                        id="expertName" 
                                                        type="text"
                                                        className="form-input" 
                                                        placeholder="전문가 선택" 
                                                        value={selectedExpert?.expertName || ''}
                                                    />
                                                    <button 
                                                        type="button" 
                                                        className="btn btn-primary text-nowrap  text-white" 
                                                        disabled={!selectCompCnst}
                                                        onClick={() => {
                                                        handleSearchExpertsList();
                                                    }}>
                                                        찾아보기
                                                    </button>
                                                </div>
                                                <div className="mb-4 flex items-center justify-center gap-2">
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreateSchedule}>
                                                        저장
                                                    </button>
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={handleCreateCancelSchedule}>
                                                        취소
                                                    </button>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-xl overflow-hidden rounded-lg border-0 p-0 px-36 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleSelectCancelExpert();
                                        }}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="font-bold mb-2">1. 추천 전문가 목록에서 선택하기</h3>
                                                <div className="flex justify-end mb-2">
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
                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                        onClick={() => {
                                                            setPageRecognizedExpertsList(1);
                                                            setRecognizedExpertSearch(recognizedExpertSearch);
                                                            fetchCnsutRecognizedExpertsData();
                                                        }}
                                                    >
                                                        검색
                                                    </button>
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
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
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectExpert(row)}>선택</button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsRecognizedExpertsList}
                                                        recordsPerPage={pageSizeRecognizedExpertsList}
                                                        page={pageRecognizedExpertsList}
                                                        onPageChange={(p) => setPageRecognizedExpertsList(p)}
                                                        onRecordsPerPageChange={setPageSizeRecognizedExpertsList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="font-bold mb-2">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="flex justify-end mb-2">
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
                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                        onClick={() => {
                                                            setPageExpertsList(1);
                                                            setExpertSearch(expertSearch);
                                                            fetchCnsutExpertsData();
                                                        }}
                                                    >
                                                        검색
                                                    </button>
                                                </div>
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={expertsList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'expertName',
                                                                title: '전문가 이름',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'mainCateList',
                                                                title: '전문분야',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        {row.mainCateList.map((item, index) => (
                                                                            index === row.mainCateList.length - 1 ?
                                                                                <span key={index}>{item.mainCateNm}</span> : <span key={index}>{item.mainCateNm}, </span>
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
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectExpert(row)}>선택</button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsExpertsList}
                                                        recordsPerPage={pageSizeExpertsList}
                                                        page={pageExpertsList}
                                                        onPageChange={(p) => setPageExpertsList(p)}
                                                        onRecordsPerPageChange={setPageSizeExpertsList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex justify-center">
                                                <button className="btn btn-primary" onClick={() => {
                                                    handleSelectCancelExpert();
                                                }}>
                                                    취소
                                                </button>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-sm overflow-hidden rounded-lg border-0 p-0 px-6 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            handleSelectCancelCnstComp();
                                        }}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="font-bold mb-2">기업 목록에서 선택하기</h3>
                                                <div className="flex justify-end mb-2">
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
                                                        className="btn btn-outline-primary text-nowrap bg-blue-500 text-white rounded-md"
                                                        onClick={() => {
                                                            setPageCnsutCompList(1);
                                                            setCompSearch(compSearch);
                                                            fetchCnsutCompListData();
                                                        }}
                                                    >
                                                        검색
                                                    </button>
                                                </div>
                                                {/* <div className="border rounded"> */}
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={cnsutCompList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'rowNum',
                                                                title: '번호',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'compName',
                                                                title: '기업 이름',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'check',
                                                                title: '선택',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectCnstComp(row)}>선택</button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsCnsutCompList}
                                                        recordsPerPage={pageSizeCnsutCompList}
                                                        page={pageCnsutCompList}
                                                        onPageChange={(p) => setPageCnsutCompList(p)}
                                                        onRecordsPerPageChange={setPageSizeCnsutCompList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 px-6 text-black dark:text-white-dark">
                                    <button
                                        type="button"
                                        onClick={() => setModal5(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="font-bold mb-2">자문주제 선택하기</h3>
                                                <div className="flex justify-end mb-2">
                                                    <select className="form-select w-24 mr-2">
                                                        <option>전체</option>
                                                    </select>
                                                    <input type="text" className="form-input w-40" placeholder="Search..." />
                                                </div>
                                                {/* <div className="border rounded"> */}
                                                <div className="datatables">
                                                    <DataTable
                                                        className="table-hover whitespace-nowrap"
                                                        records={selectCompCnstList}
                                                        noRecordsText="등록된 데이터가 없습니다."
                                                        columns={[
                                                            {
                                                                accessor: 'rowNum',
                                                                title: '번호',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'applicationTitle',
                                                                title: '기업 이름',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                            },
                                                            {
                                                                accessor: 'check',
                                                                title: '선택',
                                                                sortable: false,
                                                                textAlign: 'center',
                                                                render: (row) => (
                                                                    <div className="flex justify-center">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => handleSelectCompCnst(row)}>선택</button>
                                                                    </div>
                                                                ),
                                                            },
                                                        ]}
                                                        highlightOnHover
                                                        totalRecords={totalRecordsSelectCompCnstList}
                                                        recordsPerPage={pageSizeSelectCompCnstList}
                                                        page={pageSelectCompCnstList}
                                                        onPageChange={(p) => setPageSelectCompCnstList(p)}
                                                        onRecordsPerPageChange={setPageSizeSelectCompCnstList}
                                                        recordsPerPageOptions={[10, 20, 30, 50, 100]}
                                                        minHeight={200}
                                                        withTableBorder={true}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </>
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

export default ConsultScheduleListTable;

