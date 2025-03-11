import { GetSchedulesStatisticsResponse } from "@/types/advisorySystem/types";

interface AdvisoryCountProps {
    selectedDate: Date | undefined;
    year: number | string;
    month: number | string;
    statistics: GetSchedulesStatisticsResponse | null;
}

export const AdvisoryCount = ({ selectedDate, year, month, statistics }: AdvisoryCountProps) => {
    const getYear = (date: Date) => date.getFullYear();
    const getMonth = (date: Date) => date.getMonth() + 1;

    return (
        <div className="flex-1">
            <div className="rounded-lg bg-white shadow-md">
                {/* 상단 파란색 테두리 */}
                <div className="border-t-2 border-primary"></div>
                
                {/* 제목 영역 */}
                <div className="border-b bg-gray-50 p-4">
                    <div className="text-center text-xl font-bold text-primary">
                        {selectedDate ? getYear(selectedDate) : year}년 {selectedDate ? getMonth(selectedDate) : month}월 자문 통계
                    </div>
                </div>

                {/* 통계 테이블 */}
                <div className="divide-y text-[17px]">
                    <div className="flex px-6 py-3">
                        <span className="flex-1">총계</span>
                        <span className="text-right">{statistics?.companies || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">집중자문</span>
                        <span className="text-right">{statistics?.intensive || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">표준특허자문</span>
                        <span className="text-right">{statistics?.standard || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">단기자문</span>
                        <span className="text-right">{statistics?.shortTerm || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">기타</span>
                        <span className="text-right">{statistics?.etc || 0}</span>
                    </div>
                </div>

                {/* 하단 파란색 테두리 */}
                <div className="border-b-2 border-primary"></div>
            </div>
        </div>
    );
};
