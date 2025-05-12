import Tab4LineChart from "@/components/apps/ict-strategy/children-tab4/Line-statistic";
import Tab4TableStatistic from "@/components/apps/ict-strategy/children-tab4/table-statistic";
import Tab1TableStatistic from "../children-tab1/table-statistic";

const ComponentsTab4: React.FC = () => {
    return (
        <>
            {/* <div className="grid grid-cols-2 gap-10 py-5"> */}
            <div className="grid grid-cols-1 gap-10 py-5">
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab4LineChart />
                </div>
                <div className="border border-gray-300 p-4 rounded-lg">
                    <Tab1TableStatistic />
                </div>
            </div>
        </>
    );
};

export default ComponentsTab4;
