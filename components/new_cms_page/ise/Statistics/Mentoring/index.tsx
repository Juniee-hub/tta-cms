'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { useGetMentoringGraph, useGetCmsYearList } from '../hooks';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface Props {
    title: string;
}

type TabType = '멘토링현황' | '매칭현황';

const StatisticsMentoring = ({ title }: Props) => {
    const [currentTab, setCurrentTab] = useState<TabType>('멘토링현황');
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    const [filterStartYear, setFilterStartYear] = useState('');
    const [filterEndYear, setFilterEndYear] = useState('');

    // 년도 목록 조회
    const { data: yearData } = useGetCmsYearList();
    const { data, isLoading, error } = useGetMentoringGraph();

    // 년도 목록이 로드되면 기본 시작/종료 년도 설정
    useEffect(() => {
        if (yearData && yearData.length > 0) {
            const years = yearData
                .map((item) => item.dd)
                .sort((a, b) => Number(a) - Number(b));
            const minYear = years[0];
            const maxYear = years[years.length - 1];

            setStartDate(dayjs(`${minYear}-01-01`));
            setEndDate(dayjs(`${maxYear}-12-31`));
            setFilterStartYear(minYear);
            setFilterEndYear(maxYear);
        }
    }, [yearData]);

    const tabs: TabType[] = ['멘토링현황', '매칭현황'];

    const handleSearch = useCallback(() => {
        if (startDate && endDate) {
            setFilterStartYear(startDate.format('YYYY'));
            setFilterEndYear(endDate.format('YYYY'));
        }
    }, [startDate, endDate]);

    const formatPickerValue = useCallback((date: Dayjs | null) => {
        return date ? date.format('YYYY.MM.DD') : undefined;
    }, []);

    // 기간에 따라 데이터 필터링
    const filteredData = useMemo(() => {
        if (!data) return null;

        const filterByYear = (list: any[]) => {
            if (!list) return [];
            return list.filter((item) => {
                const year = item.dd;
                return year >= filterStartYear && year <= filterEndYear;
            });
        };

        return {
            masterMentoringList: {
                mentoringList: filterByYear(data.masterMentoringList?.mentoringList || []),
            },
            matchingList: {
                matchingList: filterByYear(data.matchingList?.matchingList || []),
            },
        };
    }, [data, filterStartYear, filterEndYear]);

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex h-[400px] items-center justify-center">
                    <p className="text-gray-500">데이터를 불러오는 중...</p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="flex h-[400px] items-center justify-center">
                    <p className="text-red-500">데이터를 불러오는데 실패했습니다.</p>
                </div>
            );
        }

        if (!filteredData) {
            return (
                <div className="flex h-[400px] items-center justify-center">
                    <p className="text-gray-500">데이터가 없습니다.</p>
                </div>
            );
        }

        switch (currentTab) {
            case '멘토링현황':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">멘토링 현황</h3>
                        {filteredData.masterMentoringList?.mentoringList && filteredData.masterMentoringList.mentoringList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={filteredData.masterMentoringList.mentoringList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="mtrgCnt" stroke="#8884d8" name="멘토링 건수" strokeWidth={2} />
                                        <Line type="monotone" dataKey="mtrgCpayEpn" stroke="#82ca9d" name="멘토링 자문비" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">멘토링 건수</th>
                                                <th className="p-3 text-right">멘토링 자문비</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.masterMentoringList.mentoringList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.mtrgCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.mtrgCpayEpn.toLocaleString()}원</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '매칭현황':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">매칭 현황</h3>
                        {filteredData.matchingList?.matchingList && filteredData.matchingList.matchingList.length > 0 ? (
                            <>
                                <div className="mb-6">
                                    <h4 className="mb-2 text-md font-semibold">표준기구별 매칭 현황</h4>
                                    <ResponsiveContainer width="100%" height={400}>
                                        <BarChart data={filteredData.matchingList.matchingList}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="dd" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="mtrgItuTCnt" fill="#8884d8" name="ITU-T" />
                                            <Bar dataKey="mtrgItuRCnt" fill="#82ca9d" name="ITU-R" />
                                            <Bar dataKey="mtrgIecCnt" fill="#ffc658" name="IEC" />
                                            <Bar dataKey="mtrgIsoCnt" fill="#ff7c7c" name="ISO" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="mb-6">
                                    <h4 className="mb-2 text-md font-semibold">레벨별 매칭 현황</h4>
                                    <ResponsiveContainer width="100%" height={400}>
                                        <BarChart data={filteredData.matchingList.matchingList}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="dd" />
                                            <YAxis />
                                            <Tooltip />
                                            <Legend />
                                            <Bar dataKey="mtrgLvl1Cnt" fill="#8884d8" name="Level 1" />
                                            <Bar dataKey="mtrgLvl2Cnt" fill="#82ca9d" name="Level 2" />
                                            <Bar dataKey="mtrgLvl3Cnt" fill="#ffc658" name="Level 3" />
                                            <Bar dataKey="mtrgLvl4Cnt" fill="#ff7c7c" name="Level 4" />
                                            <Bar dataKey="mtrgLvl5Cnt" fill="#a28fd9" name="Level 5" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>

                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">ITU-T</th>
                                                <th className="p-3 text-right">Level 1</th>
                                                <th className="p-3 text-right">Level 2</th>
                                                <th className="p-3 text-right">Level 3</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.matchingList.matchingList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.mtrgItuTCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.mtrgLvl1Cnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.mtrgLvl2Cnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.mtrgLvl3Cnt.toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
            <Title>{title} 통계</Title>

            {/* 기간 검색 */}
            <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">기간</h3>
                    <div className="flex items-center gap-[10px]">
                        <FormInputCalendar
                            name="startDate"
                            value={formatPickerValue(startDate)}
                            onChange={(value) => setStartDate(value ? dayjs(value) : null)}
                            width="w-[250px]"
                        />
                        ~
                        <FormInputCalendar
                            name="endDate"
                            value={formatPickerValue(endDate)}
                            onChange={(value) => setEndDate(value ? dayjs(value) : null)}
                            width="w-[250px]"
                        />
                    </div>
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSearch}>
                        검색
                    </Button>
                </div>
            </section>

            {/* 탭 메뉴 */}
            <section className="mt-4">
                <div className="flex gap-2 border-b border-gray-300">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setCurrentTab(tab)}
                            className={`px-4 py-2 text-sm font-medium transition-colors ${
                                currentTab === tab
                                    ? 'border-b-2 border-blue-600 text-blue-600'
                                    : 'text-gray-600 hover:text-gray-900'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </section>

            {/* 내용 영역 */}
            <section className="mt-6 bg-white p-6 shadow-sm">
                {renderContent()}
            </section>
        </>
    );
};

export default StatisticsMentoring;
