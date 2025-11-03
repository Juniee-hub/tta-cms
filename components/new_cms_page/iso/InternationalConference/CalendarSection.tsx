'use client';

import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import '@/styles/iso-calendar.css';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISO } from '@/constants/routes';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { PlusIcon } from '@radix-ui/react-icons';
import { addDays, addMonths, format, subDays, subMonths } from 'date-fns';
import { useRef, useState } from 'react';

const mockData = [
    { color: '#b966ff', value: '기타' },
    { color: '#ff507a', value: 'CT' },
    { color: '#20c945', value: 'RAN' },
    { color: '#cfdf3a', value: 'SA' },
    { color: '#a9a9a9', value: 'CT1' },
    { color: '#ffa125', value: 'CT3' },
    { color: '#ff545a', value: 'CT4' },
    { color: '#b966ff', value: 'CT6' },
    { color: '#ff507a', value: 'RAN1' },
    { color: '#20c945', value: 'RAN2' },
    { color: '#cfdf3a', value: 'RAN3' },
    { color: '#a9a9a9', value: 'RAN4' },
    { color: '#ffa125', value: 'RAN5' },
    { color: '#ff545a', value: 'SA1' },
    { color: '#b966ff', value: 'SA2' },
    { color: '#ff507a', value: 'SA3' },
    { color: '#20c945', value: 'SA4' },
    { color: '#cfdf3a', value: 'SA5' },
    { color: '#a9a9a9', value: 'SA6' },
];

const calendarEvents = [
    {
        title: '📍예정/3GPP workshop on 6G',
        start: '2025-11-10',
        end: '2025-11-12',
        color: '#b966ff',
    },
    {
        title: '📍예정/RAN#107',
        start: '2025-11-12',
        end: '2025-11-15',
        color: '#20c945',
    },
    {
        title: '📍예정/SA#107',
        start: '2025-11-12',
        end: '2025-11-15',
        color: '#cfdf3a',
    },
    {
        title: '📍예정/SA#107',
        start: '2025-11-12',
        end: '2025-11-15',
        color: '#cfdf3a',
    },
];

const fixedEvents = calendarEvents.map((ev) => ({
    ...ev,
    start: new Date(ev.start),
    end: addDays(new Date(ev.end), 1),
    allDay: true,
}));

const CalendarSection = () => {
    const [isAllSelected, setIsAllSelected] = useState(false);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [calendarView, setCalendarView] = useState('dayGridMonth');
    const calendarRef = useRef<FullCalendar>(null);

    const handlePrev = () => {
        const newDate = calendarView === 'dayGridMonth' ? subMonths(currentDate, 1) : subDays(currentDate, 7);
        setCurrentDate(newDate);
        calendarRef.current?.getApi().gotoDate(format(newDate, 'yyyy-MM-dd'));
    };

    const handleNext = () => {
        const newDate = calendarView === 'dayGridMonth' ? addMonths(currentDate, 1) : addDays(currentDate, 7);
        setCurrentDate(newDate);
        calendarRef.current?.getApi().gotoDate(format(newDate, 'yyyy-MM-dd'));
    };

    const handleToday = () => {
        const newDate = new Date();
        setCurrentDate(newDate);
        calendarRef.current?.getApi().gotoDate(format(newDate, 'yyyy-MM-dd'));
    };

    return (
        <>
            <section className="mt-10 flex items-end justify-end text-[15px]">
                <Button leftIcon={<ExcelIcon />} width="w-[120px]" fontWeight="bold">
                    엑셀 저장
                </Button>
            </section>
            <section className="flex items-center gap-1 py-3">
                <h2 className="mr-8 rounded-3xl bg-[#F3F4F6] px-5 py-3 text-lg font-bold text-[#979797]">Working Group</h2>
                <div className="flex items-center gap-3">
                    <Dropdown
                        label={calendarView === 'dayGridMonth' ? 'Monthly' : 'Weekly'}
                        items={['Monthly', 'Weekly']}
                        currentValue={calendarView}
                        onChangeValue={(value) => {
                            setCalendarView(value === 'Monthly' ? 'dayGridMonth' : 'dayGridWeek');
                            calendarRef.current?.getApi()?.changeView(value === 'Monthly' ? 'dayGridMonth' : 'dayGridWeek');
                        }}
                        width="w-[150px]"
                        className="flex h-11 items-center bg-[#F3F4F6]"
                    />
                </div>
                <Button width="w-[120px]" fontWeight="bold" onClick={handleToday} className="flex h-11 items-center bg-[#F3F4F6]">
                    Today
                </Button>
                <Button width="w-[44px]" fontWeight="bold" onClick={handlePrev} className="flex h-11 items-center justify-center bg-[#F3F4F6] px-0">
                    &lt;
                </Button>
                <Button width="w-[44px]" fontWeight="bold" onClick={handleNext} className="flex h-11 items-center justify-center bg-[#F3F4F6] px-0">
                    &gt;
                </Button>
                <span className="ml-3 text-[20px] font-semibold text-[#696a6b]">{format(currentDate, 'yyyy.MM')}</span>
            </section>

            <section className="mt-10 flex justify-start gap-3 self-stretch">
                <aside className="flex w-[200px] flex-col gap-3">
                    <CheckBox isSelected={isAllSelected} onChange={() => setIsAllSelected(!isAllSelected)} id="all" content="View all" className="border-y py-5 *:font-semibold" />
                    {mockData.map((item) => (
                        <div key={item.value} className="flex items-center gap-3">
                            <div className="size-5 rounded-full" style={{ backgroundColor: item.color }} />
                            <p className="text-sm">{item.value}</p>
                        </div>
                    ))}
                </aside>
                <section className="iso-calendar flex-1">
                    <FullCalendar
                        ref={calendarRef}
                        plugins={[dayGridPlugin]}
                        initialView={calendarView}
                        headerToolbar={false}
                        eventDisplay="block"
                        height="auto"
                        events={fixedEvents}
                        dayMaxEventRows={3}
                        eventClick={(info) => {
                            console.log(info);
                        }}
                    />
                </section>
            </section>
            <section className="mt-[34px] flex justify-end self-stretch">
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.INTERNATIONAL_CONFERENCE_CREATE}`}>
                    일정 등록
                </LinkButton>
            </section>
        </>
    );
};

export default CalendarSection;
