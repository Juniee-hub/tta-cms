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
import { InternationalMeetingItem } from './api/internationalConference';

import './CalendarSection.css';

interface Props {
    totalCount: number;
    listData: InternationalMeetingItem[];
}

const CalendarSection = ({ totalCount, listData }: Props) => {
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

    const toEvent = (item: InternationalMeetingItem) => {
        const startIso = ensureSeconds(item.confPeriodStart);
        const endIso = ensureSeconds(item.confPeriodEnd);

        let start = startIso;
        let end = endIso;

        // confPeriodStart/End가 없는 경우 기본 처리
        if (!start) {
            return null;
        }

        const sd = start ? new Date(start) : undefined;
        const ed = end ? new Date(end) : undefined;
        const isMultiDay = sd && ed && toLocalYMD(sd) !== toLocalYMD(ed);

        const colorKey = item.confPlace ?? '기타';
        const color = COLORS[colorIndexByKey(String(colorKey))];

        if (isMultiDay && sd && ed) {
            // 멀티데이 이벤트
            return {
                id: String(item.no),
                title: item.confName || '회의',
                allDay: true,
                start: toLocalYMD(sd),
                end: toLocalYMD(addDays(ed, 1)), // exclusive end
                backgroundColor: color,
                borderColor: color,
                extendedProps: {
                    no: item.no,
                    place: item.confPlace,
                    realStart: start,
                    realEnd: end,
                },
            };
        }

        // 같은 날 안에서만 진행되는 일정
        return {
            id: String(item.no),
            title: item.confName || '회의',
            start,
            end,
            backgroundColor: color,
            borderColor: color,
            extendedProps: {
                no: item.no,
                place: item.confPlace,
            },
        };
    };

    const events = listData.map(toEvent).filter((event) => event !== null);

    return (
        <section className="mt-6 flex flex-col gap-[15px] self-stretch">
            <div className="flex items-end justify-between self-stretch text-[15px]">
                <h3 className="font-medium text-[#6D7882]">
                    총 <span className="font-bold text-[#0B50D0]">{totalCount.toLocaleString()}</span>개
                </h3>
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
                    timeZone="local"
                    locale="ko"
                    initialView="dayGridMonth"
                    headerToolbar={false}
                    eventDisplay="block"
                    displayEventTime={true}
                    eventTimeFormat={{ hour: '2-digit', minute: '2-digit', hour12: false }}
                    events={events}
                    eventClick={({ event }) => {
                        const no = (event.extendedProps as any).no ?? event.id;
                        const base = path.replace(/\/$/, '');
                        router.push(`${base}/${no}`);
                    }}
                    dayCellContent={({ date }) => date.getDate()}
                    height="auto"
                />
            </div>
        </section>
    );
};

export default CalendarSection;



