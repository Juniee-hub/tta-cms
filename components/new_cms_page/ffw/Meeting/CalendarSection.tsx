'use client';

import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import '@/styles/newFullCalendar.css';
import { ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useRef, useState } from 'react';

import './CalendarSection.css';

interface Props {
    totalCount: number;
    handleCalendarView: () => void;
    mockData: any[];
}

const CalendarSection = ({ totalCount, handleCalendarView, mockData }: Props) => {
    const [view, setView] = useState('Monthly');
    const calendarRef = useRef<FullCalendar>(null);
    const router = useRouter();
    const path = usePathname();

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
    // 색 팔레트
    const COLORS = ['#0B50D0', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

    // 같은 키면 항상 같은 인덱스가 나오도록 간단 해시
    const colorIndexByKey = (key: string) => {
        let h = 0;
        for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) | 0;
        return Math.abs(h) % COLORS.length;
    };

    const toLocalYMD = (d: Date) => {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${dd}`;
    };

    const addDays = (d: Date, days: number) => {
        const nd = new Date(d);
        nd.setDate(nd.getDate() + days);
        return nd;
    };

    const ensureSeconds = (iso?: string) => (iso ? (/T\d{2}:\d{2}$/.test(iso) ? `${iso}:00` : iso) : undefined);

    const toEvent = (item: any) => {
        const startIso = ensureSeconds(item.startDate);
        const endIso = ensureSeconds(item.endDate);

        let start = startIso;
        let end = endIso;

        if (!start && item.date) {
            const [datePart, ...timeParts] = String(item.date).split(' ');
            const [sRaw, eRaw] = timeParts
                .join(' ')
                .split('~')
                .map((s) => s.trim());
            const day = datePart.replace(/\./g, '-'); // YYYY-MM-DD
            const s = sRaw?.length === 5 ? `${sRaw}:00` : sRaw;
            const e = eRaw ? (eRaw.length === 5 ? `${eRaw}:00` : eRaw) : undefined;
            start = `${day}T${s}`;
            end = e ? `${day}T${e}` : undefined;
        }

        const sd = start ? new Date(start) : undefined;
        const ed = end ? new Date(end) : undefined;
        const isMultiDay = sd && ed && toLocalYMD(sd) !== toLocalYMD(ed);

        const colorKey = item.meetingPlace ?? item.place ?? '기타';
        const color = COLORS[colorIndexByKey(String(colorKey))];

        if (isMultiDay && sd && ed) {
            // ✅ 월간(dayGrid)에서 연속 바로 표시되도록 all-day 변환 (로컬 날짜 사용)
            return {
                id: String(item.stdScheduleId ?? item.id),
                title: item.title,
                allDay: true,
                start: toLocalYMD(sd),
                end: toLocalYMD(addDays(ed, 1)), // exclusive end
                backgroundColor: color,
                borderColor: color,
                extendedProps: {
                    stdScheduleId: item.stdScheduleId,
                    place: item.meetingPlace ?? item.place,
                    realStart: start, // 실제 시각 보관
                    realEnd: end,
                },
            };
        }

        // 같은 날 안에서만 진행되는 일정은 시간 포함 그대로
        return {
            id: String(item.stdScheduleId ?? item.id),
            title: item.title,
            start,
            end,
            backgroundColor: color,
            borderColor: color,
            extendedProps: {
                stdScheduleId: item.stdScheduleId,
                place: item.meetingPlace ?? item.place,
            },
        };
    };

    console.log('mockData--->', JSON.stringify(mockData, null, 2));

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
                    timeZone="local" // ✅ 명시
                    locale="ko"
                    initialView="dayGridMonth"
                    headerToolbar={false}
                    eventDisplay="block"
                    displayEventTime={true}
                    eventTimeFormat={{ hour: '2-digit', minute: '2-digit', hour12: false }}
                    events={mockData.map(toEvent)}
                    // events={[{ title: '테스트 멀티데이', start: '2025-08-12', end: '2025-08-14', allDay: true }]}
                    eventClick={({ event }) => {
                        const stdScheduleId = (event.extendedProps as any).stdScheduleId ?? event.id;
                        const base = path.replace(/\/$/, '');
                        router.push(`${base}/${stdScheduleId}`);
                    }}
                    dayCellContent={({ date }) => date.getDate()}
                    height="auto"
                />
            </div>
        </section>
    );
};

export default CalendarSection;
