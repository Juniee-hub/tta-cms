'use client';

import { useEffect, useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import DatePicker from '@/components/common/datepicker/date-picker';
import { DownloadCnsutsRequest, DownloadCompRsltsRequest, DownloadExpertRsltsRequest, GetCnsutsStatisticsRequest } from '@/types/advisorySystem/parameters';
import { GetCnsutsStatisticsResponse } from '@/types/advisorySystem/types';
import ConsultChart from '../graph/chart';

const ConsultDataTab = () => {
    const [startDateData, setStartDateData] = useState<Date>(new Date());
    const [endDateData, setEndDateData] = useState<Date>(new Date());
    const [downloadOptions, setDownloadOptions] = useState({
        cnsutApp: false,
        compRslt: false,
        expertRslt: false,
    });

    const [cnsutsStatistics, setCnsutsStatistics] = useState<GetCnsutsStatisticsResponse[]>([]);

    const { postDownloadCompRslts, postDownloadExpertRslts, postDownloadCnsuts, getCnsutsStatistics } = useApiAdvisorySystem();

    const handleDownloadCnsuts = async () => {
        const params: DownloadCnsutsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await postDownloadCnsuts(params);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '자문신청.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('자문신청 다운로드 실패:', error);
        }
    };

    const handleDownloadCompRslts = async () => {
        const params: DownloadCompRsltsRequest = {
            startDate: startDateData.toISOString(),
            endDate: endDateData.toISOString(),
        };

        try {
            const response = await postDownloadCompRslts(params);
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '기업결과.xlsx');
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
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '전문가결과.xlsx');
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
        <form className="py-4" onSubmit={handleConsultDataDownload}>
            <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold">기간 선택</label>
                <div className="flex items-center space-x-4">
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
            <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold">다운로드 항목 선택</label>
                <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={downloadOptions.cnsutApp}
                            onChange={(e) => setDownloadOptions({ ...downloadOptions, cnsutApp: e.target.checked })}
                            className="form-checkbox"
                        />
                        <span className="ml-2">자문신청</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={downloadOptions.compRslt}
                            onChange={(e) => setDownloadOptions({ ...downloadOptions, compRslt: e.target.checked })}
                            className="form-checkbox"
                        />
                        <span className="ml-2">기업결과</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={downloadOptions.expertRslt}
                            onChange={(e) => setDownloadOptions({ ...downloadOptions, expertRslt: e.target.checked })}
                            className="form-checkbox"
                        />
                        <span className="ml-2">전문가결과</span>
                    </label>
                </div>
            </div>
            
            <button type="submit" className="btn btn-primary">
                다운로드
            </button>



            <div className="mt-10">
                <label className="mb-2 block text-xl font-semibold">통계 조회</label>
            </div>
            
            {/* {cnsutsStatistics.length > 0 && (
                <ConsultChart data={cnsutsStatistics} />
            )} */}
            <ConsultChart data={cnsutsStatistics} />

        </form>
    );
};

export default ConsultDataTab; 