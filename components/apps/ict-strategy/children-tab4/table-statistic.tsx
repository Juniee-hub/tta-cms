import React, { useState, useEffect } from 'react';
import { DataTableColumn } from 'mantine-datatable';
import { useApiPortals } from '@/services/icts';
import { PopularityEntrys } from '@/types/icts/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import DatePicker from '@/components/common/datepicker/date-picker';
import { EditButton } from '@/components/common/datatable/button';


const Tab4TableStatistic: React.FC = () => {

    const [today, setToday] = useState<Date>(new Date(new Date().toISOString()))
    
    const [StatisticData, setStatisticData] = useState<PopularityEntrys[]>([]);

    const { getPopularityEntrys, getPopularityEntry } = useApiPortals();

    const [useType, setUseType] = useState<string>('day');

    const fetchPopularityEntrysData = async () => {

        const request = {
            type: useType,
            date: today.toISOString().split('T')[0].replace(/-/g, ''),
        }

        try {
            const response = await getPopularityEntrys(request);
            setStatisticData(response);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const handleOpenUrl = async (entryId: number) => {
        
        const request = {
            entryId: entryId,
        }

        try {
            const response = await getPopularityEntry(request);
            window.open(response.url, '_blank');
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    useEffect(() => {
        fetchPopularityEntrysData();
    }, [useType]);


    const columns = [
        {
            accessor: 'stdNum',
            title: '표준번호',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'stdName',
            title: '표준명',
            textAlign: 'center',
            width: 200,
        },
        {
            accessor: 'count',
            title: '조회수',
            textAlign: 'center',
            width: 100,
        },
        {
            accessor: 'manage',
            title: '바로가기',
            textAlign: 'center',
            width: 150,
            render: (row) => (
                <EditButton text="바로가기" onClick={() => handleOpenUrl(row.entryId)} />
            ),
        },
    ] as DataTableColumn<PopularityEntrys>[]

    return (
        <>
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold text-gray-900">인기표준데이터 조회</h1>
                <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-gray-700">기간설정 : </span>
                    <DatePicker
                        className="w-32"
                        value={today.toISOString()}
                        onChange={(date) => setToday(date)}
                    />
                </div>
            </div>
            
            <div className="mt-2">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <h1 className="text-lg  text-blue-500">
                            {useType === 'day' ? 
                                today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월 ' + today.getDate() + '일' :
                                useType === 'month' ? 
                                    today.getFullYear() + '년 ' + (today.getMonth() + 1) + '월' :
                                    today.getFullYear() + '년'
                            }
                            <span className="text-black"> 통계를 제공합니다</span>
                        </h1>

                        <div className="flex items-center gap-4">
                            <div className="flex space-x-2">
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'day' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('day')}
                                >
                                    일별통계
                                </button>
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'month' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('month')}
                                >
                                    월별통계
                                </button>
                                <button 
                                    className={`tta-btn tta-btn--md ${useType === 'year' ? 'tta-btn-primary' : 'tta-btn-secondary'}`}
                                    onClick={() => setUseType('year')}
                                >
                                    연별통계
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6">
                    <DataTableWrapper
                        columns={columns}
                        data={StatisticData}
                        paginationBool={false}
                    />

                    <div className="mt-4 flex justify-center">
                        <button 
                            type="button" 
                            className="tta-btn tta-btn--md tta-btn-primary disabled:opacity-50 disabled:cursor-not-allowed" 
                            disabled={true}
                        >
                            데이터 다운로드
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Tab4TableStatistic;
