'use client';

import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import '@/styles/iso-calendar.css';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import LoadingDialog from '@/components/common/form/Loading';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISO } from '@/constants/routes';
import { DomesticMeetingItem } from './api/domesticConference';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { EventInput } from '@fullcalendar/core';
import { PlusIcon } from '@radix-ui/react-icons';
import { addDays, addMonths, format, subDays, subMonths } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

interface CalendarSectionProps {
    listData: DomesticMeetingItem[];
    totalCount: number;
    isLoading: boolean;
}

const COLOR_PALETTE = ['#b966ff', '#ff507a', '#20c945', '#cfdf3a', '#a9a9a9', '#ffa125', '#ff545a', '#1273de', '#f97316', '#0ea5e9'];

const getCategoryLabel = (item: DomesticMeetingItem) => item.cmtName || item.cmtType || '기타';

const CalendarSection = ({ listData, totalCount, isLoading }: CalendarSectionProps) => {
    const router = useRouter();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [calendarView, setCalendarView] = useState('dayGridMonth');
    const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
    const calendarRef = useRef<FullCalendar>(null);

    const colorMap = useMemo(() => {
        const map = new Map<string, string>();
        listData.forEach((item) => {
            const label = getCategoryLabel(item);
            if (label && !map.has(label)) {
                const color = COLOR_PALETTE[map.size % COLOR_PALETTE.length];
                map.set(label, color);
            }
        });
        if (map.size === 0) {
            map.set('기타', COLOR_PALETTE[0]);
        }
        return map;
    }, [listData]);

    useEffect(() => {
        setSelectedGroups(Array.from(colorMap.keys()));
    }, [colorMap]);

    const legendItems = useMemo(
        () => Array.from(colorMap.entries()).map(([label, color]) => ({ label, color })),
        [colorMap]
    );

    const parseDate = (value?: string) => {
        if (!value) return null;
        try {
            // 다양한 날짜 형식 지원
            let normalized = value.trim();

            // ISO 형식이 아니면 변환 시도
            if (!normalized.includes('T')) {
                // 'YYYY-MM-DD HH:mm:ss' 형식을 'YYYY-MM-DDTHH:mm:ss'로 변환
                normalized = normalized.replace(' ', 'T');
            }

            // 타임존 정보가 없으면 추가하지 않음 (로컬 시간으로 처리)
            const date = new Date(normalized);

            if (Number.isNaN(date.getTime())) {
                console.warn('⚠️ 날짜 파싱 실패:', value);
                return null;
            }

            return date;
        } catch (error) {
            console.error('❌ 날짜 파싱 오류:', value, error);
            return null;
        }
    };

    const calendarEvents = useMemo<EventInput[]>(() => {
        const mapped: EventInput[] = [];

        if (!listData || listData.length === 0) {
            return mapped;
        }

        listData.forEach((item) => {
            const startDate = parseDate(item.confPeriodStart);
            if (!startDate) {
                console.warn('⚠️ 시작 날짜가 없어 이벤트를 건너뜁니다:', item);
                return;
            }

            const endDate = parseDate(item.confPeriodEnd ?? item.confPeriodStart) ?? startDate;
            const category = getCategoryLabel(item);
            const color = colorMap.get(category) ?? COLOR_PALETTE[0];

            mapped.push({
                id: item.no?.toString() ?? `${item.confName}-${item.confPeriodStart}-${Date.now()}`,
                title: `${item.confName || '회의'}${item.cmtName ? ` / ${item.cmtName}` : ''}`,
                start: startDate,
                end: addDays(endDate, 1),
                allDay: true,
                backgroundColor: color,
                borderColor: color,
                extendedProps: {
                    meetingNo: item.no,
                    category,
                },
            });
        });

        console.log('📅 캘린더 이벤트 생성:', {
            총데이터수: listData.length,
            이벤트수: mapped.length,
            샘플이벤트: mapped.slice(0, 3),
        });

        return mapped;
    }, [listData, colorMap]);

    const filteredEvents = useMemo(() => {
        // selectedGroups가 비어있으면 모든 이벤트 표시 (초기 상태)
        if (selectedGroups.length === 0) return calendarEvents;
        return calendarEvents.filter((event) => {
            const category = (event.extendedProps as { category?: string })?.category;
            return !category || selectedGroups.includes(category);
        });
    }, [calendarEvents, selectedGroups]);

    const isAllSelected = selectedGroups.length === legendItems.length;

    const handleToggleAll = () => {
        if (isAllSelected) {
            setSelectedGroups([]);
        } else {
            setSelectedGroups(legendItems.map((item) => item.label));
        }
    };

    const handleToggleGroup = (label: string) => {
        setSelectedGroups((prev) =>
            prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
        );
    };

    if (isLoading) {
        return <LoadingDialog isLoading={true} />;
    }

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
                <Button leftIcon={<ExcelIcon />} width="w-[120px]" fontWeight="bold" disabled={listData.length === 0}>
                    {listData.length === 0 ? '데이터 없음' : '엑셀 저장'}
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
                    <CheckBox
                        isSelected={isAllSelected}
                        onChange={handleToggleAll}
                        id="domestic-calendar-all"
                        content={`View all (${totalCount.toLocaleString()})`}
                        className="border-y py-5 *:font-semibold"
                    />
                    {legendItems.map((item) => {
                        const isSelected = selectedGroups.includes(item.label);
                        return (
                            <button
                                key={item.label}
                                type="button"
                                className={`flex items-center gap-3 text-left transition-colors ${isSelected ? 'text-[#111827]' : 'text-[#9CA3AF]'}`}
                                onClick={() => handleToggleGroup(item.label)}
                            >
                                <div
                                    className={`size-5 rounded-full border ${isSelected ? 'border-transparent' : 'border-dashed border-[#D1D5DB]'}`}
                                    style={{ backgroundColor: isSelected ? item.color : 'transparent' }}
                                />
                                <p className="text-sm">{item.label}</p>
                            </button>
                        );
                    })}
                    {legendItems.length === 0 && (
                        <p className="text-sm text-gray-400">표시할 위원회가 없습니다.</p>
                    )}
                </aside>
                <section className="iso-calendar flex-1">
                    {filteredEvents.length === 0 && !isLoading ? (
                        <div className="flex h-[500px] items-center justify-center rounded-md border border-dashed border-gray-200 text-gray-500">
                            {listData.length === 0 ? '데이터가 없습니다.' : '표시할 일정이 없습니다.'}
                        </div>
                    ) : (
                        <FullCalendar
                            ref={calendarRef}
                            plugins={[dayGridPlugin]}
                            initialView={calendarView}
                            headerToolbar={false}
                            eventDisplay="block"
                            height="auto"
                            events={filteredEvents}
                            dayMaxEventRows={3}
                            moreLinkClick="popover"
                            eventClick={({ event }) => {
                                const meetingNo =
                                    (event.extendedProps as { meetingNo?: number })?.meetingNo ?? event.id;
                                if (meetingNo) {
                                    router.push(`${ISO.DOMESTIC_CONFERENCE}/${meetingNo}`);
                                }
                            }}
                        />
                    )}
                </section>
            </section>
            <section className="mt-[34px] flex justify-end self-stretch">
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.DOMESTIC_CONFERENCE_CREATE}`}>
                    일정 등록
                </LinkButton>
            </section>
        </>
    );
};

export default CalendarSection;
