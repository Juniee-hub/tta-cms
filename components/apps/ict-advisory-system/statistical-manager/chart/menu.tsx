// import { useEffect, useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import { GetCnsutMenuStatisticsResponse } from '@/types/advisorySystem/types';
// import { ApexOptions } from 'apexcharts';
// import { FIXED_COLORS } from '@/components/common/color/color';

// interface MenuChartProps {
//     menuData: GetCnsutMenuStatisticsResponse[];
// }

// const DEFAULT_CHART_OPTIONS: ApexOptions = {
//     chart: {
//         height: 350,
//         type: 'line',
//         stacked: false,
//         toolbar: { show: false },
//     },
//     stroke: {
//         width: [0, 2],
//         curve: 'straight',
//     },
//     plotOptions: {
//         bar: {
//             columnWidth: '50%',
//             distributed: false,
//         },
//     },
//     markers: {
//         size: 4,
//         hover: { size: 6 }
//     },
//     dataLabels: {
//         enabled: true,
//         enabledOnSeries: [0],
//         formatter: (val: number) => Math.round(val).toString(),
//         style: { fontSize: '12px' }
//     },
//     legend: {
//         show: true,
//         position: 'top',
//         horizontalAlign: 'left',
//     },
//     tooltip: {
//         shared: true,
//         intersect: false,
//     }
// };

// const MenuChart = ({ menuData }: MenuChartProps) => {
//     const [isMounted, setIsMounted] = useState(false);

//     const commonXAxisOptions = {
//         type: 'category' as const,
//         categories: menuData.map(item => item.date),
//         tickAmount: menuData.length === 1 ? 1 : menuData.length,
//         tickPlacement: 'between',
//         labels: {
//             rotate: -45,
//             rotateAlways: true,
//             style: {
//                 fontSize: '12px',
//             },
//             show: true,
//             trim: false,
//         },
//         title: {
//             text: '방문 날짜',
//             offsetY: 80
//         },
//         axisBorder: {
//             show: true
//         },
//         axisTicks: {
//             show: true
//         },
//     };

//     const MenuOptions = (type: 'total' | 'expert' | 'comp') => {
//         const maxValue = type === 'total' ? Math.max(...menuData.map(item => item.totalMemberCnt))
//          : type === 'expert' ? Math.max(...menuData.map(item => item.expertMemberCnt))
//          : Math.max(...menuData.map(item => item.compMemberCnt));

//         return {
//             ...DEFAULT_CHART_OPTIONS,
//             colors: FIXED_COLORS,
//             grid: {
//             show: true,
//             padding: {
//                 left: menuData.length === 1 ? 150 : 10,
//                 right: menuData.length === 1 ? 150 : 10
//             }
//         },
//         xaxis: commonXAxisOptions,
//         yaxis: {
//             title: {
//                 // text: '총 회원 수',
//             },
//             labels: {
//                 formatter: (val) => Math.round(val).toString(),
//             },
//             min: 0,
//             max: maxValue,
//             tickAmount: 5,
//             forceNiceScale: true,
//             axisBorder: {
//                 show: true
//             },
//             axisTicks: {
//                 show: true
//             }
//         },
//         tooltip: {
//             y: [
//                 {
//                     formatter: (val) => `${Math.round(val)} 명`,
//                 },
//                 {
//                     formatter: (val) => `${Math.round(val)} 명`,
//                 }
//             ]
//             }
//         };
//     };

//     const totalMemberSeries = [
//         {
//             name: '총 회원 수 (막대)',
//             type: 'column',
//             data: menuData.map(item => item.totalMemberCnt),
//         },
//         {
//             name: '총 회원 수 (선)',
//             type: menuData.length === 1 ? 'scatter' : 'line',
//             data: menuData.map(item => item.totalMemberCnt),
//         }
//     ];

//     const expertMemberSeries = [
//         {
//             name: '전문가 회원 수 (막대)',
//             type: 'column',
//             data: menuData.map(item => item.expertMemberCnt),
//         },
//         {
//             name: '전문가 회원 수 (선)',
//             type: menuData.length === 1 ? 'scatter' : 'line',
//             data: menuData.map(item => item.expertMemberCnt),
//         }
//     ];

//     const compMemberSeries = [
//         {
//             name: '기업 회원 수 (막대)',
//             type: 'column',
//             data: menuData.map(item => item.compMemberCnt),
//         },
//         {
//             name: '일평균 회원 수 (선)',
//             type: menuData.length === 1 ? 'scatter' : 'line',
//             data: menuData.map(item => item.compMemberCnt),
//         }
//     ];

//     useEffect(() => {
//         setIsMounted(true);
//     }, []);

//     return (
//         <div>
//             <div className="flex items-center justify-start mb-4">
//                 <h1 className="text-xl font-bold text-gray-900">회원 통계</h1>
//             </div>
//             {isMounted && (
//                 <div className="space-y-8">
//                     <div>
//                         <h2 className="text-lg font-semibold mb-4">총 회원 수</h2>
//                         <ReactApexChart
//                             options={MenuOptions('total')}
//                             series={totalMemberSeries}
//                             type="line"
//                             height={350}
//                         />
//                     </div>
//                     <div>
//                         <h2 className="text-lg font-semibold mb-4">전문가 회원 수</h2>
//                         <ReactApexChart
//                             options={MenuOptions('expert')}
//                             series={expertMemberSeries}
//                             type="line"
//                             height={350}
//                         />
//                     </div>
//                     <div>
//                         <h2 className="text-lg font-semibold mb-4">기업 회원 수</h2>
//                         <ReactApexChart
//                             options={MenuOptions('comp')}
//                             series={compMemberSeries}
//                             type="line"
//                             height={350}
//                         />
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default MenuChart;