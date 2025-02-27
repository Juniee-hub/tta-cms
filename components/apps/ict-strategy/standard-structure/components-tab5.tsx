import Tab5PieChart from "@/components/apps/ict-strategy/children-tab5/Piechart-statistic";


const ComponentsTab5: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-10 py-5">
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab5PieChart task="userActivity" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab5PieChart task="dataReport" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab5PieChart task="visitorAffiliation" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab5PieChart task="purpose" />
            </div>
        </div>
    );
};

export default ComponentsTab5;
