'use client';
import { useState } from 'react';
import ComponentsCharts from './charts-list/components-charts';
import { StatisticsTableButton } from '@/components/common/button/form';

interface DatePickerProps {
    mainSectionId?: number;
    subSectionId?: number;
    siteName?: string;
}

const ComponentsChartsList = ({ mainSectionId = 0, subSectionId = 0, siteName = '' }: DatePickerProps) => {

    const [showAll, setShowAll] = useState(false);

    const toggleAll = () => {
        setShowAll(!showAll);
    };

    return (
        <div className="rounded-lg">
            {mainSectionId && subSectionId && (
                <>
                    <div className="mb-4 flex items-center gap-4">
                        <StatisticsTableButton
                            text="통계표"
                            onClick={toggleAll}
                            show={showAll}
                        />
                    </div>

                    <div className="flex flex-col gap-4">
                        {showAll && (
                            <ComponentsCharts mainSectionId={mainSectionId} subSectionId={subSectionId} type="download" siteName={siteName} />
                        )}

                        {showAll && (
                            <ComponentsCharts mainSectionId={mainSectionId} subSectionId={subSectionId} type="pdf-viewer" siteName={siteName} />
                        )}

                        {showAll && (
                            <ComponentsCharts mainSectionId={mainSectionId} subSectionId={subSectionId} type="html-viewer" siteName={siteName} />
                        )}
                    </div>
                </>
            )}

            {!mainSectionId && !subSectionId && (
                <h1 className="text-center text-2xl font-bold">차트 데이터가 없습니다.</h1>
            )}
        </div>
    );
};

export default ComponentsChartsList;
