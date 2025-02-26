'use client';

import { useState, Fragment, useEffect } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { Dialog, Transition } from '@headlessui/react';
import { DataTableColumn } from 'mantine-datatable';
import { GetSurveysStatisticsResponse, Surveys } from '@/types/advisorySystem/types';
import DataTableWrapper from '@/components/common/datatable/data-table';
import SearchFilter from '@/components/common/search/search-form';
import { TextFilter } from '@/components/common/search/text-filter';
import DatePicker from '@/components/common/datepicker/date-picker';
import { DownloadSurveyResponseRequest } from '@/types/advisorySystem/parameters';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const defaultFilters = {
    title: '',
}

let fixedFilters = defaultFilters;

// 고정된 색상 배열 생성
const FIXED_COLORS = [
    '#4318FF', // 파랑
    '#00B7D5', // 하늘
    '#6AD01F', // 초록
    '#FF784B', // 주황
    '#FDB528', // 노랑
    '#E74694', // 분홍
    '#8E72FF', // 보라
    '#43CBFF', // 밝은 파랑
    '#96E1A6', // 밝은 초록
    '#FF9AD5', // 밝은 분홍
    '#FF6B6B', // 빨강
    '#4ECDC4', // 청록
    '#45B7D1', // 하늘청록
    '#96CEB4', // 민트
    '#FFEEAD', // 연노랑
    '#D4A5A5', // 연분홍
    '#9B59B6', // 진보라
    '#3498DB', // 밝은파랑
    '#1ABC9C', // 에메랄드
    '#F1C40F', // 골드
    '#E67E22', // 주황갈색
    '#E74C3C', // 밝은빨강
    '#2ECC71', // 밝은초록
    '#34495E'  // 남색
];

// 랜덤 색상 생성 함수를 optionResNumber 기반 색상 선택 함수로 변경
const getOptionColor = (optionResNumber: number) => {
    // optionResNumber가 1부터 시작하므로 인덱스로 변환
    const colorIndex = (optionResNumber - 1) % FIXED_COLORS.length;
    return FIXED_COLORS[colorIndex];
};

const SurveyDataTab = () => {
    const [showSurveyModal, setShowSurveyModal] = useState(false);
    const [surveys, setSurveys] = useState<Surveys[]>([]);
    const [surveyTotalRecords, setSurveyTotalRecords] = useState(0);

    const [startDateData, setStartDateData] = useState<Date>(new Date());
    const [endDateData, setEndDateData] = useState<Date>(new Date());

    const [surveyId, setSurveyId] = useState<number>(0);
    const [selectedSurveyTitle, setSelectedSurveyTitle] = useState('');

    const [filters, setFilters] = useState(defaultFilters);
    const [resetfilters, setResetfilters] = useState(false);

    const [page, setPage] = useState(1);
    const pageSize = 10;

    const [surveyStatistics, setSurveyStatistics] = useState<GetSurveysStatisticsResponse>({
        surveyStatistics: [],
        surveyTextResponses: [],
    });

    const { postGetSurveys, postDownloadSurveyResponse, getSurveysStatistics } = useApiAdvisorySystem();

    const handleGetSurveyStatistics = async () => {
        const request = {
            id: surveyId,
        };

        try {
            const response = await getSurveysStatistics(request);
            setSurveyStatistics(response);
        } catch (error) {
            console.error('Error:', error);
        }
    }

    useEffect(() => {
        handleSurveySearch();
    }, [page]);

    useEffect(() => {
        if (surveyId) {
            handleGetSurveyStatistics();
        }
    }, [surveyId]); 

    // 설문 검색 핸들러
    const handleSurveySearch = async () => {
        const request = {
            title: fixedFilters.title,
        }

        try {
            const response = await postGetSurveys(request, page - 1, pageSize);
            setSurveys(response.content);
            setSurveyTotalRecords(response.totalElements);
        } catch (error) {
            console.error('Error:', error);
        }
    };
    
    // 설문 선택 핸들러
    const handleSurveySelect = (survey: Surveys) => {
        setSurveyId(survey.surveyId);
        setSelectedSurveyTitle(survey.title);
        setShowSurveyModal(false);
    };


    const handleDownloadSurveyResponse = async () => {
        if (!surveyId) return;

        const params: DownloadSurveyResponseRequest = {
            id: surveyId,
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await postDownloadSurveyResponse(params);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `설문결과_${selectedSurveyTitle}.xlsx`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('설문결과 다운로드 실패:', error);
        }
    };

    const handlePeriodClick = (days: number) => {
        const end = new Date();
        const start = new Date();
        start.setDate(end.getDate() - days);
        setStartDateData(start);
        setEndDateData(end);
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };
        handleSurveySearch();
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const resetFilters = () => {
        setFilters(defaultFilters);
        fixedFilters = defaultFilters;
        setResetfilters(true);
        setPage(1);
        handleSurveySearch();
    };

    useEffect(() => {
        if (resetfilters) {
            handleSurveySearch();
            setResetfilters(false);
        }
    }, [resetfilters]);

    const survey_columns = [
        {
            accessor: 'rowNum',
            title: '번호',
            width: 70,
            textAlign: 'center',
        },
        {
            accessor: 'title',
            title: '설문제목',
            width: 200,
            textAlign: 'center',
            render: (row) => (
                <div className="text-left">
                    {row.title}
                </div>
            )
        },
        {
            accessor: 'select',
            title: '선택',
            width: 50,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => handleSurveySelect(row)}
                    >
                        선택
                    </button>
                </div>
            ),
        },
    ] as DataTableColumn<Surveys>[];

    const renderSurveyStatistics = () => {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {surveyStatistics.surveyStatistics.map((item) => {
                    return (
                        <div key={item.surveyItemId} className="bg-white p-4 rounded-lg shadow">
                            <h3 className="font-bold text-lg mb-4 h-16 overflow-auto">
                                {item.itemQuestion}
                            </h3>
                            <div className="flex flex-col items-center">
                                <div className="w-full h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={item.statisticDetails}
                                                dataKey="responsesCount"
                                                nameKey="content"
                                                cx="50%"
                                                cy="40%"
                                                innerRadius={30}
                                                outerRadius={70}
                                                fill="#8884d8"
                                                label={({content, responsePercentage}) => 
                                                    `${responsePercentage}%`
                                                }
                                            >
                                                {item.statisticDetails.map((entry, index) => (
                                                    <Cell 
                                                        key={`cell-${index}`} 
                                                        fill={getOptionColor(entry.optionResNumber)} 
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="w-full mt-4">
                                    <p className="text-center mb-2">총 응답 수: {item.totalItemResponses}</p>
                                    {item.statisticDetails.map((detail, idx) => (
                                        <div key={detail.optionId} className="flex gap-2 items-center">
                                            <span style={{color: getOptionColor(detail.optionResNumber)}}>●</span>
                                            <span className="text-sm">
                                                {detail.content}: {detail.responsesCount}명 ({detail.responsePercentage}%)
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    return (
        <>
            <div>
                <form className="py-4">
                    <h1 className="font-bold text-2xl mb-4">설문결과 관리</h1>
                    <div className="flex flex-col md:flex-row md:items-center mb-4">
                        <label className="w-full md:w-44 font-medium mb-1 md:mb-0">설문 제목</label>
                        <div className="flex gap-4 w-full md:w-1/2 bg-gray-100 border-gray-300 rounded">
                            <input
                                type="text"
                                className="form-input flex-1"
                                value={selectedSurveyTitle}
                                readOnly
                                placeholder="설문을 선택해주세요"
                            />
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => setShowSurveyModal(true)}
                            >
                                찾기
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center mb-4">
                        <label className="w-full md:w-44 font-medium mb-1 md:mb-0">설문응답 기간 선택</label>
                        <div className='flex flex-col gap-4'>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    className="btn btn-outline-primary px-2 py-1"
                                    onClick={() => handlePeriodClick(7)}
                                >
                                    1주일
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary px-2 py-1"
                                    onClick={() => handlePeriodClick(30)}
                                >
                                    1개월
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary px-2 py-1"
                                    onClick={() => handlePeriodClick(90)}
                                >
                                    3개월
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary px-2 py-1"
                                    onClick={() => handlePeriodClick(180)}
                                >
                                    6개월
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-primary px-2 py-1"
                                    onClick={() => handlePeriodClick(365)}
                                >
                                    1년
                                </button>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-full sm:w-auto flex flex-row gap-2 items-center">
                                    <DatePicker
                                        value={startDateData.toISOString()}
                                        onChange={(date) => {
                                            setStartDateData(date);
                                            if (date > endDateData) {
                                                setEndDateData(date);
                                            }
                                        }}
                                        placeholder="시작일"
                                    />
                                </div>
                                <span className='flex items-center'>~</span>
                                <div className="w-full sm:w-auto">
                                    <DatePicker
                                        value={endDateData.toISOString()}
                                        onChange={(date) => {
                                            setEndDateData(date);
                                            if (date < startDateData) {
                                                setStartDateData(date);
                                            }
                                        }}
                                        placeholder="종료일"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                        <button type="button" className="btn btn-primary text-nowrap text-white" onClick={handleDownloadSurveyResponse}>
                            엑셀로 다운로드
                        </button>
                    </div>
                </form>
            </div>

            <div>
                <h1 className="font-bold text-2xl mb-4">설문 통계</h1>
                <div>
                    <h2 className="font-bold text-xl mb-4">선다형 통계</h2>
                    {renderSurveyStatistics()}
                </div>
            </div>







            {/* 설문 검색 모달 */}
            <Transition appear show={showSurveyModal} as={Fragment}>
                <Dialog as="div" open={showSurveyModal} onClose={() => { setShowSurveyModal(false); resetFilters(); }}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-[black]/60" />
                    </Transition.Child>
                    <div className="fixed inset-0 z-[999] overflow-y-auto">
                        <div className="flex min-h-screen items-center justify-center px-4">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="panel w-full max-w-screen-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark">
                                    <div className="p-5">
                                        <div className="mb-5">
                                            <h5 className="text-2xl mb-5 font-semibold">설문 검색</h5>

                                            <div className="flex items-center justify-between">
                                                
                                                <div className="mb-4 w-full">
                                                    <SearchFilter 
                                                        onSearch={handleSearch} 
                                                        onReset={resetFilters} 
                                                        initialFilters={defaultFilters}
                                                    >
                                                        <TextFilter
                                                            label="설문 제목"
                                                            value={filters.title}
                                                            onChange={(value) => setFilters({ ...filters, title: value })}
                                                            placeholder="설문 제목 검색어 입력"
                                                            onKeyPress={handleKeyPress}

                                                        />
                                                    </SearchFilter>
                                                </div>
                                            </div>
                                        </div>

                                        <DataTableWrapper
                                            data={surveys}
                                            columns={survey_columns}
                                            totalRecords={surveyTotalRecords}
                                            page={page}
                                            pageSize={pageSize}
                                            onPageChange={setPage}
                                        />

                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

export default SurveyDataTab; 