'use client';

import React, { useState } from 'react';
import {
    useGetCmsYearList,
    useGetDemandGraph,
    useGetExpenseGraph,
    useGetExpertGraph,
} from '@/components/new_cms_page/ise/Statistics';

/**
 * ISE CMS 통계관리 사용 예제
 * 
 * 이 컴포넌트는 통계관리 API를 사용하는 방법을 보여줍니다.
 */
export default function StatisticsExample() {
    const [selectedYear, setSelectedYear] = useState<string>('2024');

    // 년도 목록 조회
    const { data: years, isLoading: yearsLoading } = useGetCmsYearList();

    // 수요조사 통계
    const { data: demandData, isLoading: demandLoading } = useGetDemandGraph({
        year: selectedYear,
    });

    // 출장 경비 통계
    const { data: expenseData, isLoading: expenseLoading } = useGetExpenseGraph({
        year: selectedYear,
    });

    // 전문가 통계
    const { data: expertData, isLoading: expertLoading } = useGetExpertGraph({
        year: selectedYear,
    });

    if (yearsLoading) {
        return <div>년도 목록을 불러오는 중...</div>;
    }

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">통계관리</h1>

            {/* 년도 선택 */}
            <div className="space-y-2">
                <label className="block text-sm font-medium">년도 선택</label>
                <select
                    className="w-48 px-3 py-2 border rounded-lg"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                >
                    {years?.map((year) => (
                        <option key={year.year} value={year.year}>
                            {year.year}년
                        </option>
                    ))}
                </select>
            </div>

            {/* 수요조사 통계 */}
            <div className="p-4 bg-white rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-4">수요조사 통계</h2>
                {demandLoading ? (
                    <p>로딩 중...</p>
                ) : (
                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            전체 건수: {demandData?.totalCount}건
                        </p>
                        <div className="space-y-2">
                            {demandData?.data.map((item, index) => (
                                <div key={index} className="flex justify-between">
                                    <span>{item.category}</span>
                                    <span className="font-semibold">{item.value}건</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* 출장 경비 통계 */}
            <div className="p-4 bg-white rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-4">출장 경비 통계</h2>
                {expenseLoading ? (
                    <p>로딩 중...</p>
                ) : (
                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            총 경비: {expenseData?.totalAmount?.toLocaleString()}원
                        </p>
                        <div className="space-y-2">
                            {expenseData?.data.map((item, index) => (
                                <div key={index} className="space-y-1">
                                    <p className="font-medium">{item.category}</p>
                                    <div className="grid grid-cols-3 gap-2 text-sm">
                                        <span>사전: {item.beforeAmount.toLocaleString()}원</span>
                                        <span>사후: {item.afterAmount.toLocaleString()}원</span>
                                        <span>합계: {item.totalAmount.toLocaleString()}원</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* 전문가 통계 */}
            <div className="p-4 bg-white rounded-lg shadow">
                <h2 className="text-lg font-semibold mb-4">전문가 통계</h2>
                {expertLoading ? (
                    <p>로딩 중...</p>
                ) : (
                    <div>
                        <p className="text-sm text-gray-600 mb-2">
                            전체 전문가: {expertData?.totalCount}명
                        </p>
                        <div className="space-y-2">
                            {expertData?.data.map((item, index) => (
                                <div key={index} className="flex justify-between">
                                    <span>{item.category}</span>
                                    <span className="font-semibold">
                                        {item.count}명 ({item.percentage}%)
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}




