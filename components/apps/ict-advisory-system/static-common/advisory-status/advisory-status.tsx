import { GetCnsutsAppStatisticsResponse } from '@/types/advisorySystem/types';

interface AdvisoryStatusProps {
    cnsutsAppStatistics: GetCnsutsAppStatisticsResponse;
    filters: {
        compName?: string;
        applicationTitle?: string;
        adminName?: string;
        cnsutDate?: string;
        cnsutYear?: string;
    };
}

export const AdvisoryStatus = ( { cnsutsAppStatistics, filters }: AdvisoryStatusProps) => {

    return (
        <div className="flex-1">
            <div className="rounded-lg bg-white shadow-md">
                {/* 상단 파란색 테두리 */}
                <div className="border-t-2 border-primary"></div>

                {/* 제목 영역 */}
                <div className="border-b bg-gray-50 p-4">
                    <div className="text-center text-xl font-bold text-primary">
                        {filters.cnsutDate ? filters.cnsutDate : filters.cnsutYear ? filters.cnsutYear + '년' : '전체년도'} 자문 현황
                    </div>
                </div>

                {/* 통계 테이블 */}
                <div className="divide-y text-[17px]">
                    <div className="flex px-6 py-3">
                        <span className="flex-1">총합</span>
                        <span className="text-right">{cnsutsAppStatistics.totals || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">집중자문</span>
                        <span className="text-right">{cnsutsAppStatistics.intensive || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">표준특허자문</span>
                        <span className="text-right">{cnsutsAppStatistics.standard || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">단기자문</span>
                        <span className="text-right">{cnsutsAppStatistics.shortTerm || 0}</span>
                    </div>
                    <div className="flex px-6 py-3">
                        <span className="flex-1">기타</span>
                        <span className="text-right">{cnsutsAppStatistics.etc || 0}</span>
                    </div>
                </div>

                {/* 하단 파란색 테두리 */}
                <div className="border-b-2 border-primary"></div>

            </div>
        </div>
    );
};
