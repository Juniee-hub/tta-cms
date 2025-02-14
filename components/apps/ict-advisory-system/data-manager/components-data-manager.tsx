'use client';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useState, Fragment, useEffect } from 'react';
import { IRootState } from '@/store';
import { useSelector } from 'react-redux';
import { Korean } from "flatpickr/dist/l10n/ko.js";
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { DownloadCnsutsRequest, DownloadCompRsltsRequest, DownloadExpertRsltsRequest, DownloadSurveyResponseRequest } from '@/types/advisorySystem/parameters';
import { Dialog, Transition } from '@headlessui/react';
import IconX from '@/components/icon/icon-x';
import { DataTable } from 'mantine-datatable';
import { Surveys } from '@/types/advisorySystem/types';


const DataManagerListTable = () => {
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl';
    
    const [startDateData, setStartDateData] = useState<Date>(new Date());
    const [endDateData, setEndDateData] = useState<Date>(new Date());
    
    const [surveyId, setSurveyId] = useState<number>(1);
    const [startDateSurvey, setStartDateSurvey] = useState<Date>(new Date());
    const [endDateSurvey, setEndDateSurvey] = useState<Date>(new Date());

    const { postDownloadComps, postDownloadExperts, postDownloadCompRslts, 
        postDownloadExpertRslts, postDownloadSurveyResponse, postDownloadCnsuts, postGetSurveys } = useApiAdvisorySystem();

    // 체크박스 상태 관리를 위한 state 추가
    const [downloadOptions, setDownloadOptions] = useState({
        compInfo: false,
        expertInfo: false,
        cnsutApp: false,
        compRslt: false,
        expertRslt: false,
        // expertHistory: false
    });

    const [showSurveyModal, setShowSurveyModal] = useState(false);
    const [surveySearchKeyword, setSurveySearchKeyword] = useState('');
    const [surveysList, setSurveysList] = useState<Surveys[]>([]);
    const [surveyPage, setSurveyPage] = useState(1);
    const [surveyPageSize, setSurveyPageSize] = useState(10);
    const [surveyTotalRecords, setSurveyTotalRecords] = useState(0);
    const [selectedSurveyTitle, setSelectedSurveyTitle] = useState('');

    // 사용자 데이터 다운로드 핸들러
    const handleUserDataDownload = async () => {
        if (downloadOptions.compInfo) {
            await handleDownloadComps();
        }
        if (downloadOptions.expertInfo) {
            await handleDownloadExperts();
        }
    };

    // 자문 데이터 다운로드 핸들러
    const handleConsultDataDownload = async () => {
        if (!startDateData || !endDateData) {
            alert('기간을 선택해주세요.');
            return;
        }

        if (downloadOptions.cnsutApp) {
            await handleDownloadCnsuts();
        }
        if (downloadOptions.compRslt) {
            await handleDownloadCompRslts();
        }
        if (downloadOptions.expertRslt) {
            await handleDownloadExpertRslts();
        }
    };

    const handleDownloadComps = async () => {
        try {
            const response = await postDownloadComps();
            handleDownloadExcel(response, '기업정보.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadExperts = async () => {
        try {
            const response = await postDownloadExperts();
            handleDownloadExcel(response, '전문가.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadCompRslts = async () => {
        // 시작일 설정 (한국 시간 00:00:00)
        const startDate = new Date(startDateData);
        startDate.setHours(0, 0, 0, 0);
        startDate.setMinutes(startDate.getMinutes() - startDate.getTimezoneOffset());

        // 종료일 설정 (한국 시간 23:59:59.999)
        const endDate = new Date(endDateData);
        endDate.setHours(23, 59, 59, 999);
        endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

        let reqDTO: DownloadCompRsltsRequest = {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
        };

        try {
            const response = await postDownloadCompRslts(reqDTO);
            handleDownloadExcel(response, '기업 자문결과.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadExpertRslts = async () => {
        const startDate = new Date(startDateSurvey);
        startDate.setHours(0, 0, 0, 0);
        startDate.setMinutes(startDate.getMinutes() - startDate.getTimezoneOffset());

        const endDate = new Date(endDateSurvey);
        endDate.setHours(23, 59, 59, 999);
        endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

        let reqDTO: DownloadExpertRsltsRequest = {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
        };

        try {
            const response = await postDownloadExpertRslts(reqDTO);
            handleDownloadExcel(response, '전문가 자문결과.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadSurveyResponse = async () => {
        const startDate = new Date(startDateSurvey);
        startDate.setHours(0, 0, 0, 0);
        startDate.setMinutes(startDate.getMinutes() - startDate.getTimezoneOffset());

        const endDate = new Date(endDateSurvey);
        endDate.setHours(23, 59, 59, 999);
        endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

        let reqDTO: DownloadSurveyResponseRequest = {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
            id: surveyId,
        };

        try {
            const response = await postDownloadSurveyResponse(reqDTO);
            handleDownloadExcel(response, '설문응답.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadCnsuts = async () => {
        const startDate = new Date(startDateData);
        startDate.setHours(0, 0, 0, 0);
        startDate.setMinutes(startDate.getMinutes() - startDate.getTimezoneOffset());

        const endDate = new Date(endDateData);
        endDate.setHours(23, 59, 59, 999);
        endDate.setMinutes(endDate.getMinutes() - endDate.getTimezoneOffset());

        let reqDTO: DownloadCnsutsRequest = {
            startDate: startDate.toISOString(),
            endDate: endDate.toISOString(),
        };

        try {
            const response = await postDownloadCnsuts(reqDTO);
            handleDownloadExcel(response, '자문신청서.xlsx');
        } catch (error) {
            console.error('Error:', error);
        }
    };

    const handleDownloadExcel = async (response: Blob, fileName: string) => {
        try {
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error:', error);
        }
    };

    // 설문 검색 핸들러
    const handleSurveySearch = async () => {
        try {
            const response = await postGetSurveys(
                { title: surveySearchKeyword },
                surveyPage - 1,
                surveyPageSize
            );
            setSurveysList(response.content);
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

    // 기간 버튼 클릭 핸들러 추가
    const handlePeriodClick = (days: number) => {
        const end = endDateSurvey;
        const start = new Date(end);
        start.setDate(end.getDate() - days);
        setStartDateSurvey(start);
    };

    useEffect(() => {
        if (showSurveyModal) {
            handleSurveySearch();
        }
    }, [showSurveyModal, surveyPage]);

    return (
        <>
            <div className="panel">
                <form className="py-4">
                    <>
                        <h1 className="font-bold text-2xl mb-4">사용자 데이터</h1>
                        <div className="flex flex-col md:flex-row">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">다운로드할 데이터 선택</label>
                            <div className="flex items-center gap-4 flex-wrap">
                                <label className="flex items-center">
                                    <input 
                                        type="checkbox" 
                                        className="form-checkbox"
                                        checked={downloadOptions.compInfo}
                                        onChange={(e) => setDownloadOptions(prev => ({
                                            ...prev,
                                            compInfo: e.target.checked
                                        }))}
                                    />
                                    <span className="ml-2">기업정보</span>
                                </label>
                                <label className="flex items-center">
                                    <input 
                                        type="checkbox" 
                                        className="form-checkbox"
                                        checked={downloadOptions.expertInfo}
                                        onChange={(e) => setDownloadOptions(prev => ({
                                            ...prev,
                                            expertInfo: e.target.checked
                                        }))}
                                    />
                                    <span className="ml-2">전문가 정보</span>
                                </label>
                            </div>
                        </div>

                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                            <button 
                                type="button" 
                                className="btn btn-primary text-nowrap text-white"
                                onClick={handleUserDataDownload}
                            >
                                엑셀로 다운로드
                            </button>
                        </div>
                    </>
                </form>
                <form className="py-4">
                    <>
                        <h1 className="font-bold text-2xl mb-4">자문 데이터</h1>
                        <div className="flex flex-col md:flex-row md:items-center mb-4">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">기간 필터</label>
                            <div className="flex gap-4">
                                <Flatpickr
                                    value={startDateData}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        position: isRtl ? 'auto right' : 'auto left',
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input flex-1"
                                    onChange={(date) => setStartDateData(date[0])}
                                    placeholder="시작일"
                                />
                                <span className="flex items-center">~</span>
                                <Flatpickr
                                    value={endDateData}
                                    options={{
                                        dateFormat: 'Y-m-d',
                                        position: isRtl ? 'auto right' : 'auto left',
                                        locale: Korean,
                                        disableMobile: true,
                                        onReady: function(selectedDates, dateStr, instance) {
                                            instance.monthElements.forEach(month => {
                                                month.style.order = '2';
                                            });
                                            instance.yearElements.forEach(year => {
                                                year.style.order = '1';
                                            });
                                        },
                                    }}
                                    className="form-input flex-1"
                                    onChange={(date) => setEndDateData(date[0])}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row">
                            <label className="w-full md:w-44 font-medium mb-1 md:mb-0">다운로드할 데이터 선택</label>
                            <div className="space-y-2 w-full px-4">
                                <div className="flex flex-wrap gap-4">
                                    <label className="flex items-center gap-2 min-w-[120px]">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox"
                                            checked={downloadOptions.cnsutApp}
                                            onChange={(e) => setDownloadOptions(prev => ({
                                                ...prev,
                                                cnsutApp: e.target.checked
                                            }))}
                                        />
                                        <span className="text-sm">자문신청서</span>
                                    </label>
                                    <label className="flex items-center gap-2 min-w-[120px]">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox"
                                            checked={downloadOptions.compRslt}
                                            onChange={(e) => setDownloadOptions(prev => ({
                                                ...prev,
                                                compRslt: e.target.checked
                                            }))}
                                        />
                                        <span className="text-sm">기업 자문결과</span>
                                    </label>
                                    <label className="flex items-center gap-2 min-w-[120px]">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox"
                                            checked={downloadOptions.expertRslt}
                                            onChange={(e) => setDownloadOptions(prev => ({
                                                ...prev,
                                                expertRslt: e.target.checked
                                            }))}
                                        />
                                        <span className="text-sm">전문가 자문결과</span>
                                    </label>
                                    {/* <label className="flex items-center gap-2 min-w-[120px]">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox"
                                            checked={downloadOptions.expertHistory}
                                            onChange={(e) => setDownloadOptions(prev => ({
                                                ...prev,
                                                expertHistory: e.target.checked
                                            }))}
                                        />
                                        <span className="text-sm">전문가 자문이력</span>
                                    </label> */}
                                </div>
                            </div>
                        </div>

                        <div className="mb-4 mt-6 flex items-center justify-center gap-2">
                            <button 
                                type="button" 
                                className="btn btn-primary text-nowrap text-white"
                                onClick={handleConsultDataDownload}
                            >
                                엑셀로 다운로드
                            </button>
                        </div>
                    </>
                </form>
                <form className="py-4">
                    <>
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
                                        <Flatpickr
                                            value={startDateSurvey}
                                            options={{
                                                dateFormat: 'Y-m-d',
                                                position: isRtl ? 'auto right' : 'auto left',
                                                defaultDate: new Date(),
                                                locale: Korean,
                                                disableMobile: true,
                                                onReady: function(selectedDates, dateStr, instance) {
                                                    instance.monthElements.forEach(month => {
                                                        month.style.order = '2';
                                                    });
                                                    instance.yearElements.forEach(year => {
                                                        year.style.order = '1';
                                                    });
                                                },
                                            }}
                                            className="form-input w-full sm:w-40"
                                            onChange={(date) => setStartDateSurvey(date[0])}
                                            placeholder="시작일"
                                        />
                                    </div>
                                    <span className='flex items-center'>~</span>
                                    <div className="w-full sm:w-auto">
                                        <Flatpickr
                                            value={endDateSurvey}
                                            options={{
                                                dateFormat: 'Y-m-d',
                                                position: isRtl ? 'auto right' : 'auto left',
                                                defaultDate: new Date(),
                                                locale: Korean,
                                                disableMobile: true,
                                                onReady: function(selectedDates, dateStr, instance) {
                                                    instance.monthElements.forEach(month => {
                                                        month.style.order = '2';
                                                    });
                                                    instance.yearElements.forEach(year => {
                                                        year.style.order = '1';
                                                    });
                                                },
                                            }}
                                            className="form-input w-full sm:w-40"
                                            onChange={(date) => setEndDateSurvey(date[0])}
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
                    </>
                </form>
                <style jsx>{`
                    :global(.flatpickr-current-month) {
                        display: flex !important;
                        flex-direction: row !important;
                        align-items: center !important;
                        gap: 8px !important;
                    }
                    
                    :global(.flatpickr-current-month .cur-month) {
                        order: 2 !important;
                    }
                    
                    :global(.flatpickr-current-month .numInputWrapper) {
                        order: 1 !important;
                    }
                `}</style>
            </div>

            {/* 설문 검색 모달 */}
            <Transition appear show={showSurveyModal} as={Fragment}>
                <Dialog as="div" open={showSurveyModal} onClose={() => setShowSurveyModal(false)}>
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
                                            <div className="flex items-center justify-between">
                                                <h5 className="text-2xl font-semibold">설문 검색</h5>
                                                <button
                                                    type="button"
                                                    onClick={() => setShowSurveyModal(false)}
                                                    className="text-gray-400 hover:text-gray-800 dark:hover:text-gray-600"
                                                >
                                                    <IconX />
                                                </button>
                                            </div>
                                            <div className="mt-4 flex gap-2">
                                                <input
                                                    type="text"
                                                    placeholder="설문 제목 검색"
                                                    className="form-input flex-1"
                                                    value={surveySearchKeyword}
                                                    onChange={(e) => setSurveySearchKeyword(e.target.value)}
                                                    onKeyPress={(e) => e.key === 'Enter' && handleSurveySearch()}
                                                />
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={handleSurveySearch}
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        검색
                                                </button>
                                            </div>
                                        </div>
                                        <div className="datatables">
                                            <DataTable
                                                className="table-hover whitespace-nowrap"
                                                withTableBorder={true}
                                                withColumnBorders
                                                striped
                                                highlightOnHover
                                                records={surveysList}
                                                noRecordsText="등록된 데이터가 없습니다."
                                                columns={[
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
                                                ]}
                                                totalRecords={surveyTotalRecords}
                                                recordsPerPage={surveyPageSize}
                                                page={surveyPage}
                                                onPageChange={(p) => setSurveyPage(p)}
                                                onRecordsPerPageChange={setSurveyPageSize}
                                                minHeight={250}
                                                paginationText={({ from, to, totalRecords }) => `총 ${totalRecords}건 ${from}에서 ${to}까지 표시`}
                                                paginationWithEdges
                                                paginationActiveBackgroundColor="blue"
                                                getPaginationControlProps={(control) => ({
                                                    onClick: () => {
                                                        if (control === 'first') setSurveyPage(1);
                                                        else if (control === 'last') setSurveyPage(Math.ceil(surveyTotalRecords / surveyPageSize));
                                                        else if (control === 'previous') setSurveyPage(surveyPage - 1);
                                                        else if (control === 'next') setSurveyPage(surveyPage + 1);
                                                    }
                                                })}
                                            />
                                        </div>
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

export default DataManagerListTable;
