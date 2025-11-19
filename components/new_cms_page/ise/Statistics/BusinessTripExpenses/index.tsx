'use client';

import { useState, useEffect } from 'react';
import Title from '@/components/ui/new-cms/Title';
import Button from '@/components/ui/new-cms/Button';
import Input from '@/components/ui/new-cms/Input';
import Dropdown from '@/components/new_cms/common/dropdown/Dropdown';
import { useGetCmsYearList, useGetExpenseGraph } from '../hooks';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Props {
    title: string;
}

const StatisticsBusinessTripExpenses = ({ title }: Props) => {
    const [year, setYear] = useState('2021');
    const [name, setName] = useState('');
    const [yearOptions, setYearOptions] = useState<string[]>(['2021', '2022', '2023', '2024', '2025']);
    const [searchParams, setSearchParams] = useState<{ dd?: string; sv?: string } | undefined>(undefined);
    const [hasSearched, setHasSearched] = useState(false);

    // 년도 목록 조회
    const { data: yearData } = useGetCmsYearList();
    const { data, isLoading, error } = useGetExpenseGraph(searchParams, hasSearched);

    useEffect(() => {
        if (yearData && yearData.length > 0) {
            const years = yearData.map((item) => item.dd);
            setYearOptions(years);
            if (years.length > 0) {
                setYear(years[0]);
            }
        }
    }, [yearData]);

    const handleSearch = () => {
        const params: { dd?: string; sv?: string } = {};
        if (year) params.dd = year;
        if (name) params.sv = name;
        
        setSearchParams(params);
        setHasSearched(true);
    };

    return (
        <>
            <Title>{title} 통계</Title>
            <section className="mt-4 flex flex-[1_0_0] flex-col items-start justify-start gap-3 bg-[#ECF2FE] p-[16px_34px]">
                <div className="flex flex-[1_0_0] gap-[10px] *:h-11">
                    <h3 className="w-[52px] place-content-center text-[15px] font-bold">검색조건</h3>
                    <div className="flex items-center gap-[10px]">
                        <Dropdown 
                            label="년도" 
                            width="w-[250px]" 
                            items={yearOptions} 
                            currentValue={year} 
                            onChangeValue={(value) => setYear(value)} 
                        />
                        <Input
                            name="name"
                            placeholder="전문가 성명"
                            className="w-[250px]"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <Button width="w-[86px]" variant="navy" fontWeight="bold" onClick={handleSearch}>
                        검색
                    </Button>
                </div>
            </section>

            <section className="mt-6 bg-white p-6 shadow-sm">
                {!hasSearched && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-gray-500">년도와 전문가 성명을 입력한 후 검색 버튼을 클릭하세요.</p>
                    </div>
                )}

                {hasSearched && isLoading && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-gray-500">데이터를 불러오는 중...</p>
                    </div>
                )}

                {hasSearched && error && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-red-500">데이터를 불러오는데 실패했습니다.</p>
                    </div>
                )}

                {hasSearched && !isLoading && !error && data && Array.isArray(data) && data.length > 0 && (
                    <div>
                        <h3 className="mb-4 text-lg font-bold">출장 경비 사전사후 통계</h3>
                        
                        {/* 차트 */}
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="btripSeq" label={{ value: '출장 순번', position: 'insideBottom', offset: -5 }} />
                                <YAxis label={{ value: '금액/건수', angle: -90, position: 'insideLeft' }} />
                                <Tooltip />
                                <Legend />
                                {data[0]?.beforeAmount !== undefined && <Bar dataKey="beforeAmount" fill="#8884d8" name="사전 경비" />}
                                {data[0]?.afterAmount !== undefined && <Bar dataKey="afterAmount" fill="#82ca9d" name="사후 경비" />}
                            </BarChart>
                        </ResponsiveContainer>

                        {/* 테이블 */}
                        <div className="mt-6 overflow-x-auto">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="border-b-2 border-gray-300 bg-gray-50">
                                        <th className="p-3 text-left">년도</th>
                                        <th className="p-3 text-right">출장 순번</th>
                                        {Object.keys(data[0]).filter(key => key !== 'dd' && key !== 'btripSeq').map(key => (
                                            <th key={key} className="p-3 text-right">{key}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((item, index) => (
                                        <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                                            <td className="p-3">{item.dd}</td>
                                            <td className="p-3 text-right">{item.btripSeq}</td>
                                            {Object.keys(item).filter(key => key !== 'dd' && key !== 'btripSeq').map(key => (
                                                <td key={key} className="p-3 text-right">
                                                    {typeof item[key] === 'number' ? item[key].toLocaleString() : item[key]}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {hasSearched && !isLoading && !error && (!data || (Array.isArray(data) && data.length === 0)) && (
                    <div className="flex h-[400px] items-center justify-center">
                        <p className="text-gray-500">해당 조건에 대한 데이터가 없습니다.</p>
                    </div>
                )}
            </section>
        </>
    );
};

export default StatisticsBusinessTripExpenses;
