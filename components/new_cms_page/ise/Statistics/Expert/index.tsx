'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { useGetExpertGraph, useGetCmsYearList } from '../hooks';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface Props {
    title: string;
}

type TabType = '활동표준기구' | '의장단현황' | '전문가현황' | '공/사표준기구' | '세부활동분야' | '소속기관';

const StatisticsExpert = ({ title }: Props) => {
    const [currentTab, setCurrentTab] = useState<TabType>('활동표준기구');
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    const [filterStartYear, setFilterStartYear] = useState('');
    const [filterEndYear, setFilterEndYear] = useState('');

    // 년도 목록 조회
    const { data: yearData } = useGetCmsYearList();
    const { data, isLoading, error } = useGetExpertGraph();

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

    const tabs: TabType[] = ['활동표준기구', '의장단현황', '전문가현황', '공/사표준기구', '세부활동분야', '소속기관'];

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
            actStndOrgList: {
                actStndOrgList: filterByYear(data.actStndOrgList?.actStndOrgList || []),
            },
            chairManList: {
                chairManList: filterByYear(data.chairManList?.chairManList || []),
            },
            expList: {
                expList: filterByYear(data.expList?.expList || []),
            },
            pubcStndList: {
                pubcStndList: filterByYear(data.pubcStndList?.pubcStndList || []),
            },
            detActList: {
                detActList: filterByYear(data.detActList?.detActList || []),
            },
            unitList: {
                unitList: filterByYear(data.unitList?.unitList || []),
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
            case '활동표준기구':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">활동표준기구 현황</h3>
                        {filteredData.actStndOrgList?.actStndOrgList && filteredData.actStndOrgList.actStndOrgList.length > 0 ? (
                            <ResponsiveContainer width="100%" height={400}>
                                <BarChart data={filteredData.actStndOrgList.actStndOrgList}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="dd" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="actStndOrgCntItuTCnt" fill="#8884d8" name="ITU-T" />
                                    <Bar dataKey="actStndOrgCntItuRCnt" fill="#82ca9d" name="ITU-R" />
                                    <Bar dataKey="actStndOrgCntIecCnt" fill="#ffc658" name="IEC" />
                                    <Bar dataKey="actStndOrgCntIsoCnt" fill="#ff7c7c" name="ISO" />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '의장단현황':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">의장단 임명 현황</h3>
                        {filteredData.chairManList?.chairManList && filteredData.chairManList.chairManList.length > 0 ? (
                            <div className="rounded-lg border border-gray-200 p-6">
                                <pre className="whitespace-pre-wrap break-words text-sm">{JSON.stringify(filteredData.chairManList.chairManList, null, 2)}</pre>
                            </div>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '전문가현황':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">전문가 현황</h3>
                        {filteredData.expList?.expList && filteredData.expList.expList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={filteredData.expList.expList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="expNewCnt" stroke="#8884d8" name="신규 전문가" strokeWidth={2} />
                                        <Line type="monotone" dataKey="expLeavCnt" stroke="#82ca9d" name="탈퇴 전문가" strokeWidth={2} />
                                        <Line type="monotone" dataKey="yyExpNewCnt" stroke="#ffc658" name="연간 신규" strokeWidth={2} />
                                        <Line type="monotone" dataKey="yyExpLeavCnt" stroke="#ff7c7c" name="연간 탈퇴" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">신규</th>
                                                <th className="p-3 text-right">탈퇴</th>
                                                <th className="p-3 text-right">연간 신규</th>
                                                <th className="p-3 text-right">연간 탈퇴</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.expList.expList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.expNewCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.expLeavCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.yyExpNewCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.yyExpLeavCnt.toLocaleString()}</td>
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

            case '공/사표준기구':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">공적/사적 표준기구 현황</h3>
                        {filteredData.pubcStndList?.pubcStndList && filteredData.pubcStndList.pubcStndList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.pubcStndList.pubcStndList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="pubcStndOrgTotCnt" fill="#8884d8" name="공적 표준기구" />
                                        <Bar dataKey="privStndOrgTotCnt" fill="#82ca9d" name="사적 표준기구" />
                                        <Bar dataKey="pubcPrivDuplCnt" fill="#ffc658" name="중복" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">공적 표준기구</th>
                                                <th className="p-3 text-right">사적 표준기구</th>
                                                <th className="p-3 text-right">중복</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.pubcStndList.pubcStndList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.pubcStndOrgTotCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.privStndOrgTotCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.pubcPrivDuplCnt.toLocaleString()}</td>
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

            case '세부활동분야':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">세부활동분야 현황</h3>
                        {filteredData.detActList?.detActList && filteredData.detActList.detActList.length > 0 ? (
                            <div className="rounded-lg border border-gray-200 p-6">
                                <pre className="whitespace-pre-wrap break-words text-sm">{JSON.stringify(filteredData.detActList.detActList, null, 2)}</pre>
                            </div>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '소속기관':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">소속기관 현황</h3>
                        {filteredData.unitList?.unitList && filteredData.unitList.unitList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.unitList.unitList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="unitOrgCodeSmlComyCnt" fill="#8884d8" name="중소기업" />
                                        <Bar dataKey="unitOrgCodeBigComyCnt" fill="#82ca9d" name="대기업" />
                                        <Bar dataKey="unitOrgCodeOrgCnt" fill="#ffc658" name="기관" />
                                        <Bar dataKey="unitOrgCodeSchCnt" fill="#ff7c7c" name="학교" />
                                        <Bar dataKey="unitOrgCodeEtcCnt" fill="#a28fd9" name="기타" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">중소기업</th>
                                                <th className="p-3 text-right">대기업</th>
                                                <th className="p-3 text-right">기관</th>
                                                <th className="p-3 text-right">학교</th>
                                                <th className="p-3 text-right">기타</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.unitList.unitList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.unitOrgCodeSmlComyCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.unitOrgCodeBigComyCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.unitOrgCodeOrgCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.unitOrgCodeSchCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.unitOrgCodeEtcCnt.toLocaleString()}</td>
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

export default StatisticsExpert;
