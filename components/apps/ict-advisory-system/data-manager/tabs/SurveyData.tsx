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
import { FIXED_COLORS } from '@/components/common/color/color';
import IconX from '@/components/icon/icon-x';
import { ModalCloseButton, ModalTitle } from '@/components/common/title/modal-title';
import { CreateFormButton, DownloadFormButton, ListFormButton, SecondaryFormButton } from '@/components/common/button/form';
import { EditButton } from '@/components/common/datatable/button';
import LoadingDialog from '@/components/common/form/Loading';

const defaultFilters = {
    title: '',
};

let fixedFilters = defaultFilters;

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

    const [selectedPeriod, setSelectedPeriod] = useState<number | null>(null);

    const { postGetSurveys, postDownloadSurveyResponse, getSurveysStatistics } = useApiAdvisorySystem();

    const [isLoading, setIsLoading] = useState(false);

    const handleGetSurveyStatistics = async () => {
        const request = {
            id: surveyId,
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await getSurveysStatistics(request);
            setSurveyStatistics(response);
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        handleSurveySearch();
    }, [page]);

    useEffect(() => {
        if (surveyId) {
            handleGetSurveyStatistics();
        }
    }, [surveyId, startDateData, endDateData]);

    // 설문 검색 핸들러
    const handleSurveySearch = async () => {
        const request = {
            title: fixedFilters.title,
        };

        try {
            const response = await postGetSurveys(request, page - 1, pageSize);
            setSurveys(response.content);
            setSurveyTotalRecords(response.totalElements);
        } catch (error) {
            console.log('Error:', error);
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

        setIsLoading(true);
        try {
            const response = await postDownloadSurveyResponse(params);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = `설문결과_${selectedSurveyTitle}.xlsx`;
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.log('설문결과 다운로드 실패:', error);
        }
        setIsLoading(false);
    };

    const handlePeriodClick = (days: number) => {
        setSelectedPeriod(days);
        
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        
        setStartDateData(startDate);
        setEndDateData(endDate);
        
        // 필요한 경우 여기에 데이터 조회 로직 추가
    };

    const handleSearch = () => {
        fixedFilters = {
            title: filters.title,
        };
        if (page === 1) {
            handleSurveySearch();
        } else {
            setPage(1);
        }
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
            render: (row) => <div className="text-left">{row.title}</div>,
        },
        {
            accessor: 'select',
            title: '선택',
            width: 50,
            textAlign: 'center',
            render: (row) => (
                <div className="flex items-center justify-center">
                    <EditButton text="선택" onClick={() => handleSurveySelect(row)} />
                </div>
            ),
        },
    ] as DataTableColumn<Surveys>[];

    const renderSurveyStatistics = () => {
        return (
            <>
                {surveyStatistics && surveyStatistics.surveyStatistics.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {surveyStatistics.surveyStatistics.map((item) => {
                            return (
                                <div key={item.surveyItemId} className="rounded-lg bg-white p-4 shadow">
                                    <h3 className="mb-4 h-16 overflow-auto text-lg font-bold">{item.itemQuestion}</h3>
                                    <div className="flex flex-col items-center">
                                        <div className="h-80 w-full">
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
                                                        label={({ content, responsePercentage }) => `${responsePercentage}%`}
                                                    >
                                                        {item.statisticDetails.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={getOptionColor(entry.optionResNumber)} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip />
                                                    <Legend />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                        <div className="mt-4 w-full">
                                            <p className="mb-2 text-center">총 응답 수: {item.totalItemResponses}</p>
                                            {item.statisticDetails.map((detail, idx) => (
                                                <div key={detail.optionId} className="flex items-center gap-2">
                                                    <span style={{ color: getOptionColor(detail.optionResNumber) }}>●</span>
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
                ) : (
                    <div className="flex items-center justify-center border border-gray-300 rounded-lg p-4">
                        <p className="text-center text-xl font-bold">설문 통계 데이터가 없습니다.</p>
                    </div>
                )}
            </>
        );
    };

    return (
        <>
            <div className="panel">
                <form className="py-4">
                    <h1 className="mb-4 text-2xl font-bold">설문결과 관리</h1>
                    <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                        <div className="mb-4 flex items-start gap-8">
                            <label className="w-[8.25rem] min-w-[8.25rem] font-bold">설문 제목</label>
                            <div className="flex w-full gap-4 rounded border-gray-100 bg-gray-100 sm:w-1/3">
                                <input type="text" className="form-input flex-1 text-black font-semibold" value={selectedSurveyTitle} readOnly placeholder="설문을 선택해주세요" />
                                <CreateFormButton type="button" text="찾기" onClick={() => setShowSurveyModal(true)} />
                            </div>
                        </div>

                        <div className="mb-4 flex items-start gap-8">
                            <label className="w-[8.25rem] min-w-[8.25rem] font-bold">설문응답 기간 선택</label>
                            <div className="flex w-full items-end justify-between">
                                <div className="flex flex-col gap-4">
                                    <div className="flex gap-2">
                                        <ListFormButton 
                                            type="button" 
                                            text="1주일" 
                                            onClick={() => handlePeriodClick(7)} 
                                            className={`tta-btn tta-btn--md ${selectedPeriod === 7 ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                                        />
                                        <ListFormButton 
                                            type="button" 
                                            text="1개월" 
                                            onClick={() => handlePeriodClick(30)} 
                                            className={`tta-btn tta-btn--md ${selectedPeriod === 30 ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                                        />
                                        <ListFormButton 
                                            type="button" 
                                            text="3개월" 
                                            onClick={() => handlePeriodClick(90)} 
                                            className={`tta-btn tta-btn--md ${selectedPeriod === 90 ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                                        />
                                        <ListFormButton 
                                            type="button" 
                                            text="6개월" 
                                            onClick={() => handlePeriodClick(180)} 
                                            className={`tta-btn tta-btn--md ${selectedPeriod === 180 ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                                        />
                                        <ListFormButton 
                                            type="button" 
                                            text="1년" 
                                            onClick={() => handlePeriodClick(365)} 
                                            className={`tta-btn tta-btn--md ${selectedPeriod === 365 ? 'tta-btn-secondary' : 'tta-btn-tertiary'}`}
                                        />
                                    </div>
                                    <div className="flex w-full flex-row items-center gap-2 sm:w-auto">
                                        <DatePicker
                                            value={startDateData.toISOString()}
                                            onChange={(date) => {
                                                setStartDateData(date);
                                                if (date > endDateData) {
                                                    setEndDateData(date);
                                                }
                                                setSelectedPeriod(null);
                                            }}
                                            placeholder="시작일"
                                        />

                                        <span className="flex items-center">~</span>

                                        <DatePicker
                                            value={endDateData.toISOString()}
                                            onChange={(date) => {
                                                setEndDateData(date);
                                                if (date < startDateData) {
                                                    setStartDateData(date);
                                                }
                                                setSelectedPeriod(null);
                                            }}
                                            placeholder="종료일"
                                        />
                                    </div>
                                </div>
                                <div className="ml-auto flex items-end h-full">
                                    <DownloadFormButton 
                                        type="button" 
                                        text="엑셀로 다운로드" 
                                        onClick={handleDownloadSurveyResponse}
                                        disabled={!surveyId}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mb-4 flex items-start gap-8">
                            <label className="w-[8.25rem] min-w-[8.25rem] font-bold">선다형 통계</label>
                            <div>
                                {renderSurveyStatistics()}
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            {/* 설문 검색 모달 */}
            <Transition appear show={showSurveyModal} as={Fragment}>
                <Dialog
                    as="div"
                    open={showSurveyModal}
                    onClose={() => {
                        setShowSurveyModal(false);
                        resetFilters();
                    }}
                >
                    <Transition.Child as={Fragment} enter="ease-out duration-300" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-200" leaveFrom="opacity-100" leaveTo="opacity-0">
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
                                <Dialog.Panel as="div" className="panel my-8 w-full max-w-[60rem] overflow-hidden rounded-lg border-0 p-6 text-black dark:text-white-dark">
                                    <ModalCloseButton handleCloseModal={() => setShowSurveyModal(false)} />
                                    <ModalTitle title="설문 검색" />
                                    {/* <div className="flex justify-end">
                                        <button
                                            type="button"
                                            onClick={() => setShowSurveyModal(false)}
                                            className="text-gray-400 outline-none hover:text-gray-800 dark:hover:text-gray-600 ltr:right-4 rtl:left-4"
                                        >
                                            <IconX />
                                        </button>
                                    </div> */}
                                    <div className="pt-4">
                                        {/* <h5 className="mb-5 text-2xl font-semibold">설문 검색</h5> */}

                                        <div className="flex items-center justify-between">
                                            <div className="w-full">
                                                <SearchFilter onSearch={handleSearch} onReset={resetFilters} initialFilters={defaultFilters}>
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

                                        <DataTableWrapper data={surveys} columns={survey_columns} totalRecords={surveyTotalRecords} page={page} pageSize={pageSize} onPageChange={setPage} />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            <LoadingDialog isLoading={isLoading} />
        </>
    );
};

export default SurveyDataTab;
