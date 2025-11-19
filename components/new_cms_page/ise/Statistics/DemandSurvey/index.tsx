'use client';

import { useState, useCallback } from 'react';
import dayjs, { Dayjs } from 'dayjs';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import FormInputCalendar from '@/components/new_cms/common/form/FormInputCalendar';
import { useGetDemandGraph } from '../hooks';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Props {
    title: string;
}

const StatisticsDemandSurvey = ({ title }: Props) => {
    const [startDate, setStartDate] = useState<Dayjs | null>(dayjs().subtract(1, 'year'));
    const [endDate, setEndDate] = useState<Dayjs | null>(dayjs());
    const [searchParams, setSearchParams] = useState({
        startdd: dayjs().subtract(1, 'year').format('YYYY-MM-DD'),
        enddd: dayjs().format('YYYY-MM-DD'),
    });

    const { data, isLoading, error } = useGetDemandGraph(searchParams);

    const handleSearch = useCallback(() => {
        if (startDate && endDate) {
            setSearchParams({
                startdd: startDate.format('YYYY-MM-DD'),
                enddd: endDate.format('YYYY-MM-DD'),
            });
        }
    }, [startDate, endDate]);

    const formatPickerValue = useCallback((date: Dayjs | null) => {
        return date ? date.format('YYYY.MM.DD') : undefined;
    }, []);

    return (
        <>
            <Title>{title} 통계</Title>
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

            <section className="mt-6 bg-white p-6 shadow-sm">
                {isLoading && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-gray-500">데이터를 불러오는 중...</p>
                    </div>
                )}

                {error && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-red-500">데이터를 불러오는데 실패했습니다.</p>
                    </div>
                )}

                {!isLoading && !error && data && data.length > 0 && (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">수요조사 통계</h3>
                        <ResponsiveContainer width="100%" height={400}>
                            <LineChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="dd" label={{ value: '월', position: 'insideBottom', offset: -5 }} />
                                <YAxis label={{ value: '건수', angle: -90, position: 'insideLeft' }} />
                                <Tooltip />
                                <Legend />
                                <Line 
                                    type="monotone" 
                                    dataKey="dmdReshReptCnt" 
                                    stroke="#8884d8" 
                                    name="수요조사 결과 보고 건수"
                                    strokeWidth={2}
                                />
                                <Line 
                                    type="monotone" 
                                    dataKey="dmdReshApprCnt" 
                                    stroke="#82ca9d" 
                                    name="수요조사 결과 승인 건수"
                                    strokeWidth={2}
                                />
                            </LineChart>
                        </ResponsiveContainer>

                        <div className="mt-6">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-gray-300 bg-gray-50">
                                        <th className="p-3 text-left">월</th>
                                        <th className="p-3 text-right">수요조사 결과 보고 건수</th>
                                        <th className="p-3 text-right">수요조사 결과 승인 건수</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                            <td className="p-3">{item.dd}</td>
                                            <td className="p-3 text-right">{item.dmdReshReptCnt.toLocaleString()}</td>
                                            <td className="p-3 text-right">{item.dmdReshApprCnt.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {!isLoading && !error && (!data || data.length === 0) && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-gray-500">해당 기간에 대한 데이터가 없습니다.</p>
                    </div>
                )}
            </section>
        </>
    );
};

export default StatisticsDemandSurvey;
