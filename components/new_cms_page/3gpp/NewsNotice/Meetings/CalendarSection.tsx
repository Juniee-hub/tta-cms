'use client';

import Image from 'next/image';
import { useMemo, useRef, useState } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import '@/styles/newFullCalendar.css';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { useQuery } from '@tanstack/react-query';
import axios from '@/lib/axios';
import dayjs from 'dayjs';
import LoadingDialog from '@/components/common/form/Loading';

import './CalendarSection.css';

interface Props {
    totalCount: number;
    handleCalendarView: () => void;
    mockData: any[];
    wgDropdown: {label: string, value: number | string}[];
}

const groupScheduleListByMonth = (scheduleList: any[]) => {
    let groupedSchedules: any;
    groupedSchedules = scheduleList.reduce((acc: any, schedule: any) => {
        const monthKey = dayjs(schedule.startDate).format('YYYY-MM');
        if (!acc[monthKey]) {
            acc[monthKey] = [];
        }
        acc[monthKey].push(schedule);
        return acc;
    }, {});
    return groupedSchedules;
};

const handleWgColor = (groupSeq: number) => {
    let color: string;
    switch (groupSeq) {
        // == CT 계열 (Blue 기반 변형) ==
        case 4:   // CT
            color = '#4285F4';  // Google Blue (기본)
            break;
        case 29:  // CT1
            color = '#79A6FF';  // Lighter Blue
            break;
        case 31:  // CT3
            color = '#3C64A3';  // Darker Blue
            break;
        case 32:  // CT4
            color = '#A6BEE4';  // Pastel Blue
            break;
        case 34:  // CT6
            color = '#004C99';  // Darkest Blue
            break;

        // == RAN 계열 (Green 기반 변형) ==
        case 6:   // RAN
            color = '#34A853';  // Google Green (기본)
            break;
        case 43:  // RAN1
            color = '#6AA84F';  // Lighter Green 1
            break;
        case 44:  // RAN2
            color = '#93C47D';  // Pastel Green
            break;
        case 45:  // RAN3
            color = '#27AE60';  // Emerald Green
            break;
        case 46:  // RAN4
            color = '#1E8449';  // Forest Green
            break;
        case 47:  // RAN5
            color = '#5C9A35';  // Olive Green
            break;

        // == SA 계열 (Yellow/Orange 기반 변형) ==
        case 7:   // SA
            color = '#FBBC05';  // Google Yellow (기본)
            break;
        case 51:  // SA1
            color = '#F79F1F';  // Orange-Yellow
            break;
        case 52:  // SA2
            color = '#F5B041';  // Light Orange
            break;
        case 53:  // SA3
            color = '#DC7633';  // Rust Orange
            break;
        case 54:  // SA4
            color = '#E9967A';  // Salmon Pink
            break;
        case 55:  // SA5
            color = '#FFD700';  // Gold
            break;
        case 56:  // SA6
            color = '#FF8C00';  // Dark Orange
            break;

        // == 기타 (Red 계열) ==
        case 61:  // 기타
            color = '#EA4335';  // Google Red (기본)
            break;

        // 명시되지 않은 경우
        default:
            color = '#999999'; // 기본 회색
            break;
    }
    return color;
}

// 현재 캘린더가 보고 있는 월 기반 이벤트 추출
const getFullCalendarEvents = (groupedSchedules: { [key: string]: any[] }, currentDate: Date) => {
    const currentMonthKey = dayjs(currentDate).format('YYYY-MM');

    const monthSchedules = groupedSchedules[currentMonthKey] || [];

    const events = monthSchedules.map((schedule: any) => ({
        id: schedule.stdScheduleId.toString(), // 고유 ID (실제 데이터에 맞게 조정)
        title: schedule.title,
        start: dayjs(schedule.startDate).format('YYYY-MM-DD'),
        end: dayjs(schedule.endDate).add(1, 'day').format('YYYY-MM-DD'),
        allDay: true, // 하루 종일 이벤트인 경우
        backgroundColor: handleWgColor(schedule.groupSeq), // 예시 색상
    }));

    return events;
};

const CalendarSection = ({ totalCount, handleCalendarView, mockData, wgDropdown }: Props) => {
    const path = usePathname();
    const [view, setView] = useState('Monthly');
    const calendarRef = useRef<FullCalendar>(null);
    const router = useRouter();

    const getCurrentDate = () => {
        return calendarRef.current?.getApi().getDate() as Date;
    };
    const [currentDate, setCurrentDate] = useState(getCurrentDate());
    const [currentYear, setCurrentYear] = useState(dayjs(currentDate).format('YYYY'));
    const { data: scheduleApiResponse, isLoading } = useQuery({
        queryKey: ['schedules', currentYear],
        queryFn: async () => {
            const apiUrl = `${process.env.NEXT_PUBLIC_3GPP_API_URL}/std-schedules/year`;
            const response = await axios.get(apiUrl, {
                params: {
                    searchYear: currentYear,
                },
            });
            return response.data;
        },
    });

    // 월별로 데이터 그룹핑
    const groupedSchedules = useMemo(() => {
        const scheduleList = scheduleApiResponse?.data?.scheduleList || [];
        return groupScheduleListByMonth(scheduleList);
    }, [scheduleApiResponse]);
    // 현재 월의 이벤트 추출
    const currentMonthEvents = useMemo(() => {
        return getFullCalendarEvents(groupedSchedules, currentDate);
    }, [groupedSchedules, currentDate]);

    const formatToKoreanMonth = (date: Date) => {
        return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long' }).format(date);
    };

    const handlePrev = () => {
        calendarRef.current?.getApi().prev();
        const newDate = getCurrentDate();
        setCurrentDate(newDate);
        setCurrentYear(dayjs(newDate).format('YYYY'));
    };

    const handleNext = () => {
        calendarRef.current?.getApi().next();
        const newDate = getCurrentDate();
        setCurrentDate(newDate);
        setCurrentYear(dayjs(newDate).format('YYYY'));
    };

    const handleToday = () => {
        calendarRef.current?.getApi().today();
        const newDate = getCurrentDate();
        setCurrentDate(newDate);
        setCurrentYear(dayjs(newDate).format('YYYY'));
    };

    const handleChangeView = (view: string) => {
        const calendarApi = calendarRef.current?.getApi();

        if (view === 'Monthly') {
            return calendarApi?.changeView('dayGridMonth');
        }

        return calendarApi?.changeView('dayGridWeek');
    };

    if (isLoading) return <LoadingDialog isLoading={true} />;

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{currentMonthEvents.length}</span>개
                </h3>
                <Button leftIcon={<Image src="/assets/newIcon/list.svg" alt="calendar" width={20} height={20} />} width="w-[164px]" fontWeight="bold" onClick={handleCalendarView}>
                    리스트로 보기
                </Button>
            </div>
            <div className="new-full-calendar">
                <header className="mb-5 flex h-11 items-center justify-between font-bold">
                    <Dropdown
                        label={view}
                        items={['Monthly', 'Weekly']}
                        currentValue={view}
                        onChangeValue={(value) => {
                            handleChangeView(value);
                            setView(value);
                        }}
                        width="w-48"
                    />
                    <div className="text-4xl">{formatToKoreanMonth(currentDate)}</div>
                    <div className="flex items-center gap-6">
                        <ChevronLeftIcon className="size-5 cursor-pointer" onClick={handlePrev} />
                        <div className="cursor-pointer" onClick={handleToday}>
                            오늘
                        </div>
                        <ChevronRightIcon className="size-5 cursor-pointer" onClick={handleNext} />
                    </div>
                </header>
                <FullCalendar
                    plugins={[dayGridPlugin]}
                    ref={calendarRef}
                    initialView="dayGridMonth"
                    headerToolbar={false}
                    eventDisplay={'block'}
                    events={currentMonthEvents}
                    eventClick={(info) => {
                        router.push(`${path}/${info.event.id}`);
                    }}
                    dayCellContent={({ date }) => {
                        return date.getDate();
                    }}
                    dayMaxEventRows={false}
                    height="auto"
                />
            </div>
        </section>
    );
};

export default CalendarSection;
