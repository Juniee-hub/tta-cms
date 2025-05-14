import { SecondaryFormButton } from '@/components/common/button/form';
import { useApiPortals } from '@/services/icts';
import LoadingDialog from '@/components/common/form/Loading';
import { useState } from 'react';

interface PieChartDownloadCsvProps {
    title: string;
    useType: string;
    startDate: string;
    endDate: string;
};

export const PieChartCsvDownloader = ({ title, useType, startDate, endDate }: PieChartDownloadCsvProps) => {
    const { getUserActivityCsv, getDataReportCsv, getVisitorAffiliationCsv, getPurposeCsv } = useApiPortals();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '이용자 통계') {
            const csvResponse = await getUserActivityCsv(useType, startDate, endDate);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
            }
        } else if (title === '방문자 소속 조직') {
            const csvResponse = await getVisitorAffiliationCsv(useType, startDate, endDate);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
            }
        } else if (title === '데이터 보고서 다운로드 통계') {
            const csvResponse = await getDataReportCsv(useType, startDate, endDate);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
            }
        } else if (title === '데이터 활용 목적') {
            const csvResponse = await getPurposeCsv(useType, startDate, endDate);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
            }
        }
        
        if (fileName) {
            setIsLoading(true);
            try {
                const blob = new Blob([response], { type: 'application/octet-stream' });

                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = fileName;
                link.click();
                URL.revokeObjectURL(link.href);
            } catch (error) {
                console.log('Error:', error);
            }
            setIsLoading(false);
        }
    };

    return (
        <SecondaryFormButton 
            type="button" 
            onClick={handleDownload}
            text="CSV 다운로드"
        />
    );
};


interface TableDownloadCsvProps {
    title: string;
    useType: string;
    startDate: string;
    endDate: string;
};

export const TableCsvDownloader = ({ title, useType, startDate, endDate }: TableDownloadCsvProps) => {
    const { getPopularityEntrysCsv } = useApiPortals();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '인기표준데이터 조회') {
            const csvResponse = await getPopularityEntrysCsv(useType, startDate, endDate);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
            }
        } 

        if (fileName) {
            setIsLoading(true);
            try {
                const blob = new Blob([response], { type: 'application/octet-stream' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = fileName;
                link.click();
                URL.revokeObjectURL(link.href);
            } catch (error) {
                console.log('Error:', error);
            }
            setIsLoading(false);
        }
    };

    return (
        <SecondaryFormButton 
            type="button" 
            onClick={handleDownload}
            text="CSV 다운로드"
        />
    );
};


interface LineDownloadCsvProps {
    title: string;
    upCodeId?: number;
    startYear?: number;
    endYear?: number;
}


export const LineCsvDownloader = ({ title, upCodeId, startYear, endYear }: LineDownloadCsvProps) => {
    const { getStdVariationTrendCsv } = useApiPortals();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    
    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '표준데이터 증감 추이' && upCodeId && startYear && endYear) {
            const csvResponse = await getStdVariationTrendCsv(upCodeId, startYear, endYear);
            response = csvResponse.blob;
            fileName = csvResponse.fileName;
            if (!fileName) {
                fileName = `${title}_${startYear}-${endYear}.csv`;
            }
        }

        if (fileName) {
            setIsLoading(true);
            try {
                const blob = new Blob([response], { type: 'application/octet-stream' });
                const link = document.createElement('a');
                link.href = URL.createObjectURL(blob);
                link.download = fileName;
                link.click();
                URL.revokeObjectURL(link.href);
            } catch (error) {
                console.log('Error:', error);
            }
            setIsLoading(false);
        }
    };

    return (
        <SecondaryFormButton 
            type="button" 
            onClick={handleDownload}
            text="CSV 다운로드"
        />
    );
};
