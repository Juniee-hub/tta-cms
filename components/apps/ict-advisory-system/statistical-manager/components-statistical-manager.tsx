'use client';

import StatisticsSearchFilter from '@/components/apps/ict-advisory-system/statistical-manager/search-filter-tab';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { GetCnsutMenuStatisticsResponse, GetCnsutVisitStatisticsResponse, GetCnsutUserStatisticsResponse, GetStatisticsMenusResponse } from '@/types/advisorySystem/types';
import { useEffect, useState } from 'react';
import { SelectFilter } from '@/components/common/search/select-filter';
import { ButtonFilter } from '@/components/common/search/button-filter';
import VisitChart from './chart/visit';
import UserChart from './chart/user';
import MenuChart from './chart/menu';

const statistics_type = [
    {
        label: '홈페이지 방문횟수 통계',
        accessor: 'visitCount',
    },
    {
        label: '메뉴별 방문횟수 통계',
        accessor: 'menuCount',
    },
    {
        label: '회원 수 통계',
        accessor: 'userCount',
    },
]

const statistics_type_year_or_month = [
    {
        label: '연도별',
        accessor: 'year',
    },
    {
        label: '월별',
        accessor: 'month',
    },
]

let startYear = 2018;
const YEAR_OPTIONS: { value: string; label: string }[] = [];
const MONTH_OPTIONS: { value: string; label: string }[] = [];
const currentYear = new Date().getFullYear();
YEAR_OPTIONS.push({ value: 'all', label: '전체연도' });
for (let year = currentYear; year >= startYear; year--) {
    YEAR_OPTIONS.push({ value: year.toString(), label: year.toString() });
    MONTH_OPTIONS.push({ value: year.toString(), label: year.toString() });
}

const defaultFilters = {
    statistics_type: statistics_type[0].accessor,
    year: null as number | string | null,
    type: statistics_type_year_or_month[0].accessor,
    menuId: 0 as number | null,
}

const StatisticalManagerListTable = () => {
    
    const { postGetCnsutUserStatistics, postGetCnsutVisitStatistics, postGetCnsutMenuStatistics, getStatisticsMenus } = useApiAdvisorySystem();
    
    const [userStatistics, setUserStatistics] = useState<GetCnsutUserStatisticsResponse[]>([]);
    const [visitStatistics, setVisitStatistics] = useState<GetCnsutVisitStatisticsResponse[]>([]);
    const [menuStatistics, setMenuStatistics] = useState<GetCnsutMenuStatisticsResponse[]>([]);
    const [menuList, setMenuList] = useState<GetStatisticsMenusResponse[]>([]);

    // let filters = defaultFilters;
    const [filters, setFilters] = useState(defaultFilters);

    const fetchUserStatistics = async () => {
        if (filters.year === "all") {
            filters.year = null;
        }

        const request = {
            year: filters.year as number | null,
            type: filters.type.toString()
        }


        const response = await postGetCnsutUserStatistics(request);
        setUserStatistics(response);
    }

    const fetchVisitStatistics = async () => {
        if (filters.year === "all") {
            filters.year = null;
        }

        const request = {
            year: filters.year as number | null,
            type: filters.type.toString()
        }


        const response = await postGetCnsutVisitStatistics(request);
        setVisitStatistics(response);
    }

    const fetchMenuStatistics = async () => {
        if (filters.year === "all") {
            filters.year = null;
        }

        const request = {
            year: filters.year as number | null,
            type: filters.type.toString(),
            menuId: filters.menuId
        }


        const response = await postGetCnsutMenuStatistics(request);
        setMenuStatistics(response);
    }

    
    useEffect(() => {
        const fetchMenuList = async () => {
            const response = await getStatisticsMenus();
            setMenuList(response);

            // default
            setFilters({ ...filters, menuId: response[0].menuId });
        }
        fetchMenuList();

    }, []);

    useEffect(() => {
        if (filters.type === "year") {
            filters.year = YEAR_OPTIONS[0].value;
        } else {
            filters.year = MONTH_OPTIONS[0].value;
        }
    }, [filters.type]);

    useEffect(() => {
        if (filters.statistics_type === "userCount") {
            fetchUserStatistics();
        } else if (filters.statistics_type === "visitCount") {
            fetchVisitStatistics();
        } else if (filters.statistics_type === "menuCount") {
            fetchMenuStatistics();
        }
    }, [filters]);
    

    return (
        <div className="panel mt-0">
            <>
                <StatisticsSearchFilter onSearch={() => {}} onReset={() => {}}>

                    <ButtonFilter
                        label="통계 종류"
                        value={filters.statistics_type}
                        options={statistics_type.map((item) => ({ label: item.label, value: item.accessor }))}
                        onChange={(value) => {
                            setFilters({ ...filters, statistics_type: value });
                        }}
                    />

                    <ButtonFilter
                        label="구분"
                        value={filters.type}
                        options={statistics_type_year_or_month.map((item) => ({ label: item.label, value: item.accessor }))}
                        onChange={(value) => {
                            setFilters({ ...filters, type: value });
                        }}
                    />

                    {filters.type !== "year" && (
                        <SelectFilter
                            label="연도 선택"
                            value={filters.year?.toString() || ''}
                            options={filters.type === "year" ? YEAR_OPTIONS.map((item) => ({ label: item.label, value: item.value })) : MONTH_OPTIONS.map((item) => ({ label: item.label, value: item.value }))}
                            onChange={(value) => {
                                if (value) {
                                    setFilters({ ...filters, year: Number(value) });
                                }
                            }}
                            selectMinWidth="sm:w-[220px]"
                            className='z-20'
                        />
                    )}

                    {filters.statistics_type === "menuCount" && (
                        <SelectFilter
                            label="메뉴 선택"
                            value={filters.menuId?.toString() || ''}
                            options={menuList.map((item) => ({ label: item.menuNm, value: item.menuId.toString() }))}
                            onChange={(value) => {
                                setFilters({ ...filters, menuId: Number(value) });
                            }}
                            selectMinWidth="sm:w-[220px]"
                            className='z-10'
                        />
                    )}
                </StatisticsSearchFilter>
                
                <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                    {filters.statistics_type === "visitCount" && <VisitChart visitData={visitStatistics} />}
                    {filters.statistics_type === "userCount" && <UserChart userData={userStatistics} />}
                    {filters.statistics_type === "menuCount" && <MenuChart menuData={menuStatistics} />}
                </div>
            </>
        </div>
    );
};

export default StatisticalManagerListTable;
