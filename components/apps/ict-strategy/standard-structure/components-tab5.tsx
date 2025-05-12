import Tab1PieChart from "../children-tab1/Piechart-statistic";


const ComponentsTab5: React.FC = () => {
    return (
        <div className="grid grid-cols-2 gap-10 py-5">
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab1PieChart task="userActivity" title="이용자 통계" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab1PieChart task="dataReport" title="데이터 보고서 다운로드 통계" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab1PieChart task="visitorAffiliation" title="방문자 소속 조직" />
            </div>
            <div className="border border-gray-300 p-4 rounded-lg">
                <Tab1PieChart task="purpose" title="데이터 활용 목적" />
            </div>
        </div>
    );
};

export default ComponentsTab5;
