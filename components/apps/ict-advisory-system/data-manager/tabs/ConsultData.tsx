'use client';

import { useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import DatePicker from '@/components/common/datepicker/date-picker';
import { DownloadCnsutsRequest, DownloadCompRsltsRequest, DownloadExpertRsltsRequest, GetCnsutsStatisticsRequest } from '@/types/advisorySystem/parameters';
import { GetCnsutsStatisticsResponse } from '@/types/advisorySystem/types';
import ConsultChart from '../graph/chart';
import { DownloadFormButton, SecondaryFormButton } from '@/components/common/button/form';
import LoadingDialog from '@/components/common/form/Loading';

const ConsultDataTab = () => {
    const [startDateData, setStartDateData] = useState<Date>(() => {
        const startDataDefault = new Date();
        startDataDefault.setDate(startDataDefault.getDate() - 730);
        return startDataDefault;
    });
    const [endDateData, setEndDateData] = useState<Date>(new Date());
    const [downloadOptions, setDownloadOptions] = useState({
        cnsutApp: false,
        compRslt: false,
        expertRslt: false,
    });

    const [cnsutsStatistics, setCnsutsStatistics] = useState<GetCnsutsStatisticsResponse[]>([]);

    const { postDownloadCompRslts, postDownloadExpertRslts, postDownloadCnsuts, getCnsutsStatistics } = useApiAdvisorySystem();

    const [isLoading, setIsLoading] = useState(false);

    const handleDownloadCnsuts = async () => {
        const params: DownloadCnsutsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        setIsLoading(true);
        try {
            const response = await postDownloadCnsuts(params);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '자문신청.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('자문신청 다운로드 실패:', error);
        }
        setIsLoading(false);
    };

    const handleDownloadCompRslts = async () => {
        const params: DownloadCompRsltsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await postDownloadCompRslts(params);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '기업결과.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('기업결과 다운로드 실패:', error);
        }
    };

    const handleDownloadExpertRslts = async () => {
        const params: DownloadExpertRsltsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await postDownloadExpertRslts(params);
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '전문가결과.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('전문가결과 다운로드 실패:', error);
        }
    };

    const handleConsultDataDownload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!startDateData || !endDateData) {
            alert('기간을 선택해주세요.');
            return;
        }

        if (downloadOptions.cnsutApp) await handleDownloadCnsuts();
        if (downloadOptions.compRslt) await handleDownloadCompRslts();
        if (downloadOptions.expertRslt) await handleDownloadExpertRslts();
    };

    const handleGetCnsutsStatistics = async () => {
        const request: GetCnsutsStatisticsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await getCnsutsStatistics(request);
            setCnsutsStatistics(response);
        } catch (error) {
            console.error('자문신청 통계 조회 실패:', error);
        }
    };

    useEffect(() => {
        handleGetCnsutsStatistics();
    }, [startDateData, endDateData]);

    return (
        <div className="panel">
            <form className="py-4" onSubmit={handleConsultDataDownload}>
                <h1 className="mb-4 text-2xl font-bold">자문 데이터 관리</h1>

                <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                    <div className="mb-4 flex items-start gap-8">
                        <label className="w-[8.25rem] min-w-[8.25rem] font-bold">기간 선택</label>

                        <div className="flex items-center gap-2">
                            <DatePicker
                                value={startDateData.toISOString()}
                                onChange={(date: Date) => {
                                    setStartDateData(date);
                                    if (date > endDateData) {
                                        setEndDateData(date);
                                    }
                                }}
                                placeholder="시작일"
                            />
                            <span>~</span>
                            <DatePicker
                                value={endDateData.toISOString()}
                                onChange={(date: Date) => {
                                    setEndDateData(date);
                                    if (date < startDateData) {
                                        setStartDateData(date);
                                    }
                                }}
                                placeholder="종료일"
                            />
                        </div>
                    </div>

                    <div className="mb-4 flex items-start gap-8">
                        <label className="w-[8.25rem] min-w-[8.25rem] font-bold">통계 그래프</label>
                        <div className="w-full">
                            <ConsultChart data={cnsutsStatistics} />
                        </div>
                    </div>

                    <div className="mb-4 flex items-start gap-8">
                        <label className="w-[8.25rem] min-w-[8.25rem] font-bold">다운로드 항목 선택</label>

                        <div className="flex items-center gap-2">
                            <DownloadFormButton
                                type="button"
                                text="자문신청"
                                onClick={handleDownloadCnsuts}
                            />  
                            <DownloadFormButton
                                type="button"
                                text="기업결과"
                                onClick={handleDownloadCompRslts}
                            />
                            <DownloadFormButton
                                type="button"
                                text="전문가결과"
                                onClick={handleDownloadExpertRslts}
                            />
                        </div>
                    </div>
                </div>
            </form>
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default ConsultDataTab;
