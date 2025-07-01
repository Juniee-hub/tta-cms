'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import '@/styles/newFullCalendar.css';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';

interface Props {
    totalCount: number;
    handleCalendarView: () => void;
    mockData: any[];
}

const CalendarSection = ({ totalCount, handleCalendarView, mockData }: Props) => {
    const [view, setView] = useState('Monthly');
    const calendarRef = useRef<FullCalendar>(null);
    const router = useRouter();

    const getCurrentDate = () => {
        return calendarRef.current?.getApi().getDate() as Date;
    };
    const [currentDate, setCurrentDate] = useState(getCurrentDate());

    const formatToKoreanMonth = (date: Date) => {
        return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long' }).format(date);
    };

    const handlePrev = () => {
        calendarRef.current?.getApi().prev();
        setCurrentDate(getCurrentDate());
    };

    const handleNext = () => {
        calendarRef.current?.getApi().next();
        setCurrentDate(getCurrentDate());
    };

    const handleToday = () => {
        calendarRef.current?.getApi().today();
        setCurrentDate(getCurrentDate());
    };

    const handleChangeView = (view: string) => {
        const calendarApi = calendarRef.current?.getApi();

        if (view === 'Monthly') {
            return calendarApi?.changeView('dayGridMonth');
        }

        return calendarApi?.changeView('dayGridWeek');
    };

    //TODO: 추후 회의시간 start, end, time 형식에 따라 변경 필요
    const parseEvent = (mockData: any) => {
        const [datePart, ...timeParts] = mockData.date.split(' ');
        const timeRange = timeParts.join(' ');
        const startTime = timeRange.split('~').map((t) => t.trim())[0];

        const start = datePart.replace(/\./g, '-') + 'T' + startTime + ':00';

        return {
            id: mockData.id,
            title: mockData.title,
            start,
        };
    };

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount}</span>개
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
                    eventDisplay="block"
                    events={mockData.map((item) => parseEvent(item))}
                    eventClick={(info) => {
                        router.push(`/meeting/${info.event.id}`);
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
