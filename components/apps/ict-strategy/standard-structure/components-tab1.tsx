import Tab1LineChart from "@/components/apps/ict-strategy/children-tab1/Line-statistic";
import Tab1PieChart from "@/components/apps/ict-strategy/children-tab1/Piechart-statistic";
import Tab1TableStatistic from "@/components/apps/ict-strategy/children-tab1/table-statistic";

const ComponentsTab1: React.FC = () => {
    return (
        <>
            <div className="grid grid-cols-2 gap-10 py-5">
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab1LineChart />
                </div>
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab1PieChart task="userActivity" title="이용자 통계" />
                </div>
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab1PieChart task="purpose" title="데이터 활용 목적" />
                </div>
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab1TableStatistic />
                </div>
            </div>
        </>
    );
};

export default ComponentsTab1;
