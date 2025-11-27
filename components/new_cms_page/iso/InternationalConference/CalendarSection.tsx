'use client';

import ExcelIcon from '@/components/icon/new_cms/icon-excel';
import '@/styles/iso-calendar.css';
import CheckBox from '@/components/new_cms/common/CheckBox';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import LoadingDialog from '@/components/common/form/Loading';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import ReasonInputModal from '@/components/new_cms/common/modal/ReasonInputModal';
import { ISO } from '@/constants/routes';
import { InternationalMeetingItem } from './api/internationalConference';
import { useIsoCmsCommonApi } from '../common/api';
import { useDownloadInternationalMeetingScheduleExcel, useDownloadInternationalStandardMeetingExcel } from './hooks/useInternationalConference';
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import { EventInput } from '@fullcalendar/core';
import { PlusIcon } from '@radix-ui/react-icons';
import { addDays, addMonths, format, subDays, subMonths } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SearchType } from '.';

interface CalendarSectionProps {
    listData: InternationalMeetingItem[];
    totalCount: number;
    isLoading: boolean;
    searchParams: SearchType;
}

const COLOR_PALETTE = ['#b966ff', '#ff507a', '#20c945', '#cfdf3a', '#a9a9a9', '#ffa125', '#ff545a', '#1273de', '#f97316', '#0ea5e9'];

const getCategoryLabel = (item: InternationalMeetingItem) => item.wgName || item.cmtName || item.cmtType || '기타';

const CalendarSection = ({ listData, totalCount, isLoading, searchParams }: CalendarSectionProps) => {
    const router = useRouter();
    const { insertDownloadReason } = useIsoCmsCommonApi();
    const { mutate: downloadScheduleExcel } = useDownloadInternationalMeetingScheduleExcel();
    const { mutate: downloadStandardExcel } = useDownloadInternationalStandardMeetingExcel();
    const [currentDate, setCurrentDate] = useState(new Date());
    const [calendarView, setCalendarView] = useState('dayGridMonth');
    const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
    const [isStandardModalOpen, setIsStandardModalOpen] = useState(false);
    const [scheduleReason, setScheduleReason] = useState('');
    const [standardReason, setStandardReason] = useState('');
    const [isDownloading, setIsDownloading] = useState(false);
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
        const normalized = value.includes('T') ? value : value.replace(' ', 'T');
        const date = new Date(normalized);
        return Number.isNaN(date.getTime()) ? null : date;
    };

    const calendarEvents = useMemo<EventInput[]>(() => {
        const mapped: EventInput[] = [];
        listData.forEach((item) => {
            const startDate = parseDate(item.confPeriodStart);
            if (!startDate) {
                return;
            }
            const endDate = parseDate(item.confPeriodEnd ?? item.confPeriodStart) ?? startDate;
            const category = getCategoryLabel(item);
            const color = colorMap.get(category) ?? COLOR_PALETTE[0];

            mapped.push({
                id: item.no?.toString() ?? `${item.confName}-${item.confPeriodStart}`,
                title: `${item.confName || '회의'}${item.wgName ? ` / ${item.wgName}` : ''}`,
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

    const handleScheduleDownload = async () => {
        const reason = scheduleReason.trim();
        if (!reason) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            await insertDownloadReason({
                menu: '전체 국제회의',
                title: '국제 회의 일정',
                downReason: reason,
                workCode: 'E',
            });

            downloadScheduleExcel(undefined, {
                onSuccess: () => {
                    setIsScheduleModalOpen(false);
                    setIsDownloading(false);
                    setScheduleReason('');
                },
                onError: () => {
                    setIsDownloading(false);
                },
            });
        } catch (error) {
            console.error('❌ 다운로드 사유 저장 실패:', error);
            alert('다운로드 사유 저장에 실패했습니다.');
            setIsDownloading(false);
        }
    };

    const handleStandardDownload = async () => {
        const reason = standardReason.trim();
        if (!reason) {
            alert('다운로드 사유를 입력해주세요.');
            return;
        }

        setIsDownloading(true);

        try {
            await insertDownloadReason({
                menu: '전체 국제회의',
                title: '국제 표준화 위원회',
                downReason: reason,
                workCode: 'E',
            });

            downloadStandardExcel(
                {
                    searchValue1: searchParams.searchValue1,
                    searchValue2: searchParams.searchValue2,
                    searchValue3: searchParams.searchValue3,
                    searchKeyword: searchParams.searchKeyword,
                },
                {
                    onSuccess: () => {
                        setIsStandardModalOpen(false);
                        setIsDownloading(false);
                        setStandardReason('');
                    },
                    onError: () => {
                        setIsDownloading(false);
                    },
                }
            );
        } catch (error) {
            console.error('❌ 다운로드 사유 저장 실패:', error);
            alert('다운로드 사유 저장에 실패했습니다.');
            setIsDownloading(false);
        }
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
            <section className="mt-10 flex flex-wrap items-end justify-between gap-4 text-[15px]">
                <Button leftIcon={<ExcelIcon />} width="w-[120px]" fontWeight="bold" disabled={listData.length === 0}>
                    {listData.length === 0 ? '데이터 없음' : '엑셀 저장'}
                </Button>
                <div className="flex flex-wrap items-center gap-[10px]">
                    <Button
                        width="w-[120px]"
                        fontWeight="bold"
                        onClick={() => setIsScheduleModalOpen(true)}
                        disabled={isDownloading || listData.length === 0}
                    >
                        {isDownloading ? '처리중...' : '국제 회의 일정'}
                    </Button>
                    <Button
                        width="w-[130px]"
                        fontWeight="bold"
                        variant="deepBlue"
                        onClick={() => setIsStandardModalOpen(true)}
                        disabled={isDownloading || listData.length === 0}
                    >
                        {isDownloading ? '처리중...' : '국제 표준화 위원회'}
                    </Button>
                    <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${ISO.INTERNATIONAL_CONFERENCE_CREATE}`}>
                        일정 등록
                    </LinkButton>
                </div>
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
                        id="international-calendar-all"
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
                        <p className="text-sm text-gray-400">표시할 워킹 그룹이 없습니다.</p>
                    )}
                </aside>
                <section className="iso-calendar flex-1">
                    {filteredEvents.length === 0 ? (
                        <div className="flex h-[500px] items-center justify-center rounded-md border border-dashed border-gray-200 text-gray-500">
                            표시할 일정이 없습니다.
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
                            eventClick={({ event }) => {
                                const meetingNo =
                                    (event.extendedProps as { meetingNo?: number })?.meetingNo ?? event.id;
                                if (meetingNo) {
                                    router.push(`${ISO.INTERNATIONAL_CONFERENCE}/${meetingNo}`);
                                }
                            }}
                        />
                    )}
                </section>
            </section>

            <ReasonInputModal
                type="download"
                isOpen={isScheduleModalOpen}
                onClose={() => setIsScheduleModalOpen(false)}
                onSave={handleScheduleDownload}
                reason={scheduleReason}
                onReasonChange={setScheduleReason}
            />

            <ReasonInputModal
                type="download"
                isOpen={isStandardModalOpen}
                onClose={() => setIsStandardModalOpen(false)}
                onSave={handleStandardDownload}
                reason={standardReason}
                onReasonChange={setStandardReason}
            />
        </>
    );
};

export default CalendarSection;

