'use client';

import { useState, useMemo, useEffect, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { useGetResultGraph, useGetCmsYearList } from '../hooks';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

interface Props {
    title: string;
}

type TabType = '기고서현황' | '전문가지원경비' | '지원경비' | '기고서결과' | '전문가기고서' | '신규용어' | '표준이슈' | '전문가기관경비' | '전문가소속경비' | '신규전문가연간' | '신규의장단';

const StatisticsResultReport = ({ title }: Props) => {
    const [currentTab, setCurrentTab] = useState<TabType>('기고서현황');
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    const [filterStartYear, setFilterStartYear] = useState('');
    const [filterEndYear, setFilterEndYear] = useState('');

    // 년도 목록 조회
    const { data: yearData } = useGetCmsYearList();
    const { data, isLoading, error } = useGetResultGraph();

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

    const tabs: TabType[] = ['기고서현황', '전문가지원경비', '지원경비', '기고서결과', '전문가기고서', '신규용어', '표준이슈', '전문가기관경비', '전문가소속경비', '신규전문가연간', '신규의장단'];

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
            idocList: { idocList: filterByYear(data.idocList?.idocList || []) },
            expSupExpenssList: { expSupExpenssList: filterByYear(data.expSupExpenssList?.expSupExpenssList || []) },
            supEpnList: { supEpnList: filterByYear(data.supEpnList?.supEpnList || []) },
            idocResultList: { idocResultList: filterByYear(data.idocResultList?.idocResultList || []) },
            expIdocList: { expIdocList: filterByYear(data.expIdocList?.expIdocList || []) },
            newWordList: { newWordList: filterByYear(data.newWordList?.newWordList || []) },
            stdIssueList: { stdIssueList: filterByYear(data.stdIssueList?.stdIssueList || []) },
            expOrgCostList: { expOrgCostList: filterByYear(data.expOrgCostList?.expOrgCostList || []) },
            expAffiliCostList: { expAffiliCostList: filterByYear(data.expAffiliCostList?.expAffiliCostList || []) },
            newExpYearList: { newExpYearList: filterByYear(data.newExpYearList?.newExpYearList || []) },
            newChairManList: { newChairManList: filterByYear(data.newChairManList?.newChairManList || []) },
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
            case '기고서현황':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">기고서 현황</h3>
                        {filteredData.idocList?.idocList && filteredData.idocList.idocList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.idocList.idocList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="idocCnt" fill="#8884d8" name="기고서 건수" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">기고서 건수</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.idocList.idocList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.idocCnt.toLocaleString()}</td>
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

            case '전문가지원경비':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">전문가 지원 경비</h3>
                        {filteredData.expSupExpenssList?.expSupExpenssList && filteredData.expSupExpenssList.expSupExpenssList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={filteredData.expSupExpenssList.expSupExpenssList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="btripTotEpn" stroke="#8884d8" name="총 경비" strokeWidth={2} />
                                        <Line type="monotone" dataKey="btripEpnPayCnt" stroke="#82ca9d" name="경비 지급 건수" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">총 경비</th>
                                                <th className="p-3 text-right">경비 지급 건수</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.expSupExpenssList.expSupExpenssList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.btripTotEpn.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.btripEpnPayCnt.toLocaleString()}</td>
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

            case '지원경비':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">지원 경비</h3>
                        {filteredData.supEpnList?.supEpnList && filteredData.supEpnList.supEpnList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.supEpnList.supEpnList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="btripEpnCtacCnt" fill="#8884d8" name="접촉경비" />
                                        <Bar dataKey="btripEpnUtacCnt" fill="#82ca9d" name="비접촉경비" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">접촉경비</th>
                                                <th className="p-3 text-right">비접촉경비</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.supEpnList.supEpnList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.btripEpnCtacCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.btripEpnUtacCnt.toLocaleString()}</td>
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

            case '기고서결과':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">기고서 결과</h3>
                        {filteredData.idocResultList?.idocResultList && filteredData.idocResultList.idocResultList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.idocResultList.idocResultList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="reltRptCnt" fill="#8884d8" name="관련 보고서 건수" />
                                        <Bar dataKey="idocCnt" fill="#82ca9d" name="기고서 건수" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">관련 보고서 건수</th>
                                                <th className="p-3 text-right">기고서 건수</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.idocResultList.idocResultList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.reltRptCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.idocCnt.toLocaleString()}</td>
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

            case '전문가기고서':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">전문가 기고서</h3>
                        {filteredData.expIdocList?.expIdocList && filteredData.expIdocList.expIdocList.length > 0 ? (
                            <div className="rounded-lg border border-gray-200 p-6">
                                <pre className="whitespace-pre-wrap break-words text-sm">{JSON.stringify(filteredData.expIdocList.expIdocList, null, 2)}</pre>
                            </div>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '신규용어':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">신규 용어</h3>
                        {filteredData.newWordList?.newWordList && filteredData.newWordList.newWordList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.newWordList.newWordList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Bar dataKey="reltRptCnt" fill="#8884d8" name="관련 보고서" />
                                        <Bar dataKey="newTrimCnt" fill="#82ca9d" name="신규 용어" />
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">관련 보고서</th>
                                                <th className="p-3 text-right">신규 용어</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.newWordList.newWordList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.reltRptCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.newTrimCnt.toLocaleString()}</td>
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

            case '표준이슈':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">표준 이슈</h3>
                        {filteredData.stdIssueList?.stdIssueList && filteredData.stdIssueList.stdIssueList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={filteredData.stdIssueList.stdIssueList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="isuTrimCnt" stroke="#8884d8" name="이슈 건수" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">이슈 건수</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.stdIssueList.stdIssueList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.isuTrimCnt.toLocaleString()}</td>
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

            case '전문가기관경비':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">전문가 기관 경비</h3>
                        {filteredData.expOrgCostList?.expOrgCostList && filteredData.expOrgCostList.expOrgCostList.length > 0 ? (
                            <div className="rounded-lg border border-gray-200 p-6">
                                <pre className="whitespace-pre-wrap break-words text-sm">{JSON.stringify(filteredData.expOrgCostList.expOrgCostList, null, 2)}</pre>
                            </div>
                        ) : (
                            <p className="text-gray-500">데이터가 없습니다.</p>
                        )}
                    </div>
                );

            case '전문가소속경비':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">전문가 소속 경비</h3>
                        {filteredData.expAffiliCostList?.expAffiliCostList && filteredData.expAffiliCostList.expAffiliCostList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <BarChart data={filteredData.expAffiliCostList.expAffiliCostList}>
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
                                            {filteredData.expAffiliCostList.expAffiliCostList.map((item, index) => (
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

            case '신규전문가연간':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">신규 전문가 연간</h3>
                        {filteredData.newExpYearList?.newExpYearList && filteredData.newExpYearList.newExpYearList.length > 0 ? (
                            <>
                                <ResponsiveContainer width="100%" height={400}>
                                    <LineChart data={filteredData.newExpYearList.newExpYearList}>
                                        <CartesianGrid strokeDasharray="3 3" />
                                        <XAxis dataKey="dd" />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />
                                        <Line type="monotone" dataKey="reltRptApprCnt" stroke="#8884d8" name="보고서 승인" strokeWidth={2} />
                                        <Line type="monotone" dataKey="yyExpReltRptApprCnt" stroke="#82ca9d" name="연간 전문가 보고서 승인" strokeWidth={2} />
                                    </LineChart>
                                </ResponsiveContainer>
                                <div className="mt-6">
                                    <table className="w-full border-collapse">
                                        <thead>
                                            <tr className="border-b-2 border-gray-300 bg-gray-50">
                                                <th className="p-3 text-left">년도</th>
                                                <th className="p-3 text-right">보고서 승인</th>
                                                <th className="p-3 text-right">연간 전문가 보고서 승인</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredData.newExpYearList.newExpYearList.map((item, index) => (
                                                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                                    <td className="p-3">{item.dd}</td>
                                                    <td className="p-3 text-right">{item.reltRptApprCnt.toLocaleString()}</td>
                                                    <td className="p-3 text-right">{item.yyExpReltRptApprCnt.toLocaleString()}</td>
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

            case '신규의장단':
                return (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">신규 의장단</h3>
                        {filteredData.newChairManList?.newChairManList && filteredData.newChairManList.newChairManList.length > 0 ? (
                            <div className="rounded-lg border border-gray-200 p-6">
                                <pre className="whitespace-pre-wrap break-words text-sm">{JSON.stringify(filteredData.newChairManList.newChairManList, null, 2)}</pre>
                            </div>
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
                <div className="flex flex-wrap gap-2 border-b border-gray-300">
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

export default StatisticsResultReport;
