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
import { GetSchedulesResponse, SchedulesDetails, GetCnsutCompListResponse, GetSelectCompCnstListResponse, Schedules, CnstComps, SelectCompCnsts } from '@/types/advisorySystem/types';
import { GetSchedulesRequestDTO, GetSchedulesDetailRequestDTO, GetSelectCompCnstListRequestDTO, CreateScheduleRequestDTO } from '@/types/advisorySystem/parameters';


interface Expert {
    성명: string;
    소속: string;
    전문분야: string;
}
const rowData = [
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
    { number: 'No', category: `(주)한국전자 자문`, status: `2024. 09. 05 ~ 2024. 09. 06`, selection: `(주)한국전자 분당사옥 10층 10번 회의실` },
];
const ConsultScheduleListTable = () => {
    const [modal, setModal] = useState(false); // 자문일정추가
    const [modal2, setModal2] = useState(false); // 자문일정상세
    const [modal3, setModal3] = useState(false); // 전문가 선택
    const [modal4, setModal4] = useState(false); // 기업 선택, 수정필요
    const [modal5, setModal5] = useState(false); // 기업 자문 신청 주제 선택
    const [viewList, setViewList] = useState(false);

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
    
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';

    const [selectedDate, setSelectedDate] = useState<DateSelectArg | undefined>(undefined);
    const [selectedDate2, setSelectedDate2] = useState<Date | undefined>(undefined);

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


    const { postGetSchedules, postGetSchedulesDetail, postGetCnsutCompList, postGetSelectCompCnstList, postCreateSchedule } = useApiAdvisorySystem(); 

    const cols = [
        { accessor: 'compName', title: '기업이름' },
    ];
    const [searchtype, setSearchType] = useState<any>('');
    const [search, setSearch] = useState('');

    const [adminId, setAdminId] = useState<string>('');
    const [year, setYear] = useState<string>(getYear(now));
    const [month, setMonth] = useState<string>(getMonth(now));
    const [date, setDate] = useState<string>(getDate(now));

    const fetchSchedulesData = async () => {
        let reqDTO: GetSchedulesRequestDTO = {
            adminId: adminId,
            year: year,
            month: month,
        };
        
        try {
            const response = await postGetSchedules(reqDTO, 0, 1000);
            setSchedules(response.content);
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
        try {
            const response = await postGetCnsutCompList({}, pageCnsutCompList-1, pageSizeCnsutCompList);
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

    const handleSetToday = () => {
        setDate(getDate(now));
        setYear(getYear(now));
        setMonth(getMonth(now));
    }

    const handleSetSelectedDate = (dateInfo: DateSelectArg) => {
        setSelectedDate(dateInfo);
        fetchSchedulesDetailData(dateInfo.startStr);
        setModal2(true);
    }   

    const handleSearchCnstCompList = () => {
        fetchCnsutCompListData();
        setPageCnsutCompList(1);
        setModal4(true);
    }   

    const handleSelectCnstComp = (comp: CnstComps) => {
        setSelectedCnsutComp(comp);
        setModal4(false);
    }   

    const handleSearchCompCnstList = () => {
        console.log(selectedCnsutComp);
        fetchSelectCompCnstListData();
        setPageSelectCompCnstList(1);
        setModal5(true);
    }   

    const handleSelectCompCnst = (compCnst: SelectCompCnsts) => {
        setSelectCompCnst(compCnst);
        setModal5(false);
    }   

    const handleCreateSchedule = () => {
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setModal(false);
    }

    const handleCreateCancelSchedule = () => {
        setSelectedCnsutComp(null);
        setSelectCompCnst(null);
        setModal(false);
    }



    useEffect(() => {
        if (viewList) {
            fetchSchedulesListData();
        } else {
            fetchSchedulesData();
        }
    }, [viewList]);

    useEffect(() => {
        fetchCnsutCompListData();
    }, [pageCnsutCompList]);

    useEffect(() => {
        fetchSelectCompCnstListData();
    }, [pageSelectCompCnstList]);

    // useEffect(() => {
    //     console.log(adminId, year, month);
    //     fetchSchedulesData();
    // }, [adminId, year, month]);

    const [events, setEvents] = useState<any>([
        {
            id: 1,
            title: '자문일정',
            start: now.getFullYear() + '-' + getMonth(now) + '-02',
            end: now.getFullYear() + '-' + getMonth(now) + '-03',
            className: 'orange-200'
        },
        {
            id: 2,
            title: '자문일정',
            start: now.getFullYear() + '-' + getMonth(now) + '-03',
            end: now.getFullYear() + '-' + getMonth(now) + '-04',
            className: 'red-200'
        },
        {
            id: 3,
            title: '자문일정',
            start: now.getFullYear() + '-' + getMonth(now) + '-04',
            end: now.getFullYear() + '-' + getMonth(now) + '-05',
            className: 'green-200'
        },
        {
            id: 4,
            title: '자문일정',
            start: now.getFullYear() + '-' + getMonth(now) + '-05',
            end: now.getFullYear() + '-' + getMonth(now) + '-06',
            className: 'gray-200'
        },
        {
            id: 4,
            title: '자문일정',
            start: now.getFullYear() + '-' + getMonth(now) + '-06',
            end: now.getFullYear() + '-' + getMonth(now) + '-07',
            className: 'orange-200'
        },
        // Add more events with different colors
    ]);

    const recommendedExperts: Expert[] = [
        { 성명: '강신각', 소속: 'ETRI', 전문분야: '통신망, 정보기술융합' },
        { 성명: '고남석', 소속: '한국산업흥신공단', 전문분야: '통신망' },
        { 성명: '고아라', 소속: '경북대학교', 전문분야: '통신망, 사물인터넷' },
        { 성명: '권경운', 소속: '동서대학교 메카트로닉스융합', 전문분야: '통신망, 소프트웨어/콘텐츠, 전력/이동통신, 사물인터넷' }
    ];

    const selectedExperts: Expert[] = [
        { 성명: '김재기', 소속: '동서대학교', 전문분야: '정보기술융합, 전력/이동통신, 메이커이터, 소프트웨어/콘텐츠, 사물인터넷' },
        { 성명: '강신우', 소속: '시간대형큰 전자화면과', 전문분야: '정보기술융합, 소프트웨어/콘텐츠, 방송' },
        { 성명: '강신각', 소속: 'ETRI', 전문분야: '통신망, 정보기술융합' }
    ];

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
                    <div className="lg:min-w-[17rem]">
                        <table className="table-auto border-collapse border border-gray-400 bg-white w-full">
                            <div className="flex items-center justify-end py-2 text-base font-semibold">1월 자문횟수요약</div>
                            <tbody>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">업체수</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">12</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">자문완료</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">2</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">자문완료</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">3</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">표준특허자문</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">4</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">단기자문</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">2</td>
                                </tr>
                                <tr>
                                    <td className="border border-gray-400 px-4 w-1/2">기타</td>
                                    <td className="border border-gray-400 px-4 w-1/2 text-left">1</td>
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
                            records={schedules}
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
                            highlightOnHover
                            totalRecords={totalRecords}
                            recordsPerPage={pageSize}
                            page={page}
                            onPageChange={(p) => setPage(p)}
                            onRecordsPerPageChange={setPageSize}
                            recordsPerPageOptions={[10, 20, 30, 50, 100]}
                            minHeight={200}
                            withTableBorder={true}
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
                            droppable={true}
                            eventClick={() => setModal2(true)}
                            select={(info) => {
                                handleSetSelectedDate(info);
                            }}
                            eventBackgroundColor="#ffffff"
                            eventBorderColor="#e5e7eb"
                            eventTextColor="#000000"
                            height="auto"
                        />
                    </div>
                )}
                <div className="flex gap-2 justify-end mt-4">
                    <button className="btn btn-primary px-4 py-2 rounded" onClick={() => setModal(true)}>자문일정추가</button>
                    <button className="btn btn-primary px-4 py-2 rounded">다운로드</button>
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
                                                        // disabled={!selectedCnsutComp}
                                                    >
                                                        찾아보기
                                                    </button>
                                                </div>
                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        자문주제
                                                    </label>
                                                    <input id="policyName" type="text" className="form-input" placeholder="자문주제 입력" />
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
                                                            onChange={(date) => setSelectedDate(date[0])}
                                                            placeholder="시작일"
                                                        />
                                                    </div>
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
                                                            onChange={(date) => setSelectedDate(date[0])}
                                                            placeholder="시작일"
                                                        />
                                                        <Flatpickr
                                                            value={selectedDate2}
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
                                                            onChange={(date) => setSelectedDate2(date[0])}
                                                            placeholder="시작일"
                                                        />
                                                        <label className="flex items-center gap-4">
                                                            <span>점심시간 포함</span>
                                                            <input type="checkbox" name="group3" className="mr-2 h-4 w-4" />
                                                        </label>
                                                    </div>
                                                </div>

                                                <div className="mb-4 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        자문장소
                                                    </label>
                                                    <input id="policyName" type="text" className="form-input" placeholder="자문 위치 입력" />
                                                </div>
                                                <div className="mb-10 items-center justify-between gap-5 sm:flex md:gap-10">
                                                    <label className="w-24 shrink-0 sm:w-32" htmlFor="version">
                                                        전문가
                                                    </label>
                                                    <input id="policyName" type="text" className="form-input" placeholder="입력폼" />
                                                    <button type="button" className="btn btn-primary text-nowrap  text-white" onClick={() => setModal3(true)}>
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
                                        onClick={() => setModal3(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="font-bold mb-2">1. 추천 전문가 목록에서 선택하기</h3>
                                                <div className="border rounded">
                                                    <table className="w-full">
                                                        <thead className="bg-gray-100">
                                                            <tr>
                                                                <th className="p-2 text-left">성명</th>
                                                                <th className="p-2 text-left">소속</th>
                                                                <th className="p-2 text-left">전문분야</th>
                                                                <th className="p-2 text-left">선택</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {recommendedExperts.map((expert, idx) => (
                                                                <tr key={idx} className="border-t">
                                                                    <td className="p-2">{expert.성명}</td>
                                                                    <td className="p-2">{expert.소속}</td>
                                                                    <td className="p-2">{expert.전문분야}</td>
                                                                    <td className="p-2">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => setModal3(false)}>선택</button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="font-bold mb-2">2. 전체 전문가 목록에서 선택하기</h3>
                                                <div className="flex justify-end mb-2">
                                                    <select className="form-select w-24 mr-2">
                                                        <option>전체</option>
                                                    </select>
                                                    <input type="text" className="form-input w-40" placeholder="Search..." />
                                                </div>
                                                <div className="border rounded">
                                                    <table className="w-full">
                                                        <thead className="bg-gray-100">
                                                            <tr>
                                                                <th className="p-2 text-left">성명</th>
                                                                <th className="p-2 text-left">소속</th>
                                                                <th className="p-2 text-left">전문분야</th>
                                                                <th className="p-2 text-left">선택</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {selectedExperts.map((expert, idx) => (
                                                                <tr key={idx} className="border-t">
                                                                    <td className="p-2">{expert.성명}</td>
                                                                    <td className="p-2">{expert.소속}</td>
                                                                    <td className="p-2">{expert.전문분야}</td>
                                                                    <td className="p-2">
                                                                        <button className="btn btn-sm btn-outline-primary" onClick={() => setModal3(false)}>선택</button>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className="flex justify-center">
                                                <button className="btn btn-primary" onClick={() => setModal3(false)}>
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
                                        onClick={() => setModal4(false)}
                                        className="absolute top-4 text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                    >
                                        <IconX />
                                    </button>
                                    <>
                                        <div className="space-y-6 py-10">
                                            <div>
                                                <h3 className="font-bold mb-2">기업 목록에서 선택하기</h3>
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
                                                        records={cnsutCompList}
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

