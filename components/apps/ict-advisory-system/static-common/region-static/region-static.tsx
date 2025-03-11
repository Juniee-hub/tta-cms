import { ModalTitle } from '@/components/common/title/modal-title';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { useEffect, useState } from 'react';

const defaultStats = {
    seoul: 0,
    busan: 0,
    daegu: 0,
    incheon: 0,
    gwangju: 0,
    daejeon: 0,
    ulsan: 0,
    sejong: 0,
    gyeonggi: 0,
    gangwon: 0,
    chungbuk: 0,
    chungnam: 0,
    jeonbuk: 0,
    jeonnam: 0,
    gyeongbuk: 0,
    gyeongnam: 0,
    jeju: 0,
    total: 0,
};

const StatsRegionName = {
    seoul: '서울',
    busan: '부산',
    daegu: '대구',
    incheon: '인천',
    gwangju: '광주',
    daejeon: '대전',
    ulsan: '울산',
    sejong: '세종',
    gyeonggi: '경기',
    gangwon: '강원',
    chungbuk: '충북',
    chungnam: '충남',
    jeonbuk: '전북',
    jeonnam: '전남',
    gyeongbuk: '경북',
    gyeongnam: '경남',
    jeju: '제주',
    total: '총계',
};

export const RegionStatic = () => {
    const { postGetRegionStatistics } = useApiAdvisorySystem();

    const [regionStatistics, setRegionStatistics] = useState<any>(defaultStats);

    const fetchRegionStatistics = async () => {
        try {
            const response = await postGetRegionStatistics();
            setRegionStatistics(response);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    useEffect(() => {
        fetchRegionStatistics();
    }, []);

    return (
        <div className="mt-6 overflow-x-auto">
            <ModalTitle title="지역별 통계" />
            <div className="border-t-2 border-primary"></div>
            <table className="min-w-full divide-y divide-gray-200 text-nowrap">
                <thead>
                    <tr className="text-center">
                        {Object.keys(regionStatistics).map((region, index) => (
                            <th key={index} className="border px-4 py-2">
                                {StatsRegionName[region as keyof typeof StatsRegionName]}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-l border-r text-center">
                        {Object.values(regionStatistics).map((value, index) => (
                            <td key={index} className="border px-4 py-2">
                                {Number(value) || 0}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
            <div className="border-t-2 border-primary"></div>
        </div>
    );
};
