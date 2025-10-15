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

// 현재 캘린더가 보고 있는 월 기반 이벤트 추출
// TODO : groupSeq 별 색깔 부여
const getFullCalendarEvents = (groupedSchedules: { [key: string]: any[] }, currentDate: Date) => {
    const currentMonthKey = dayjs(currentDate).format('YYYY-MM');

    const monthSchedules = groupedSchedules[currentMonthKey] || [];

    const events = monthSchedules.map((schedule: any) => ({
        id: schedule.stdScheduleId.toString(), // 고유 ID (실제 데이터에 맞게 조정)
        title: schedule.title,
        start: dayjs(schedule.startDate).format('YYYY-MM-DD'),
        end: dayjs(schedule.endDate).add(1, 'day').format('YYYY-MM-DD'),
        allDay: true, // 하루 종일 이벤트인 경우
        backgroundColor: '#0B50D0', // 예시 색상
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
