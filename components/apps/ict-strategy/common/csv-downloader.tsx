import { SecondaryFormButton } from '@/components/common/button/form';
import { useApiPortals } from '@/services/icts';

interface PieChartDownloadCsvProps {
    title: string;
    useType: string;
    today: string;
};

export const PieChartCsvDownloader = ({ title, useType, today }: PieChartDownloadCsvProps) => {
    const { getUserActivityCsv, getDataReportCsv, getVisitorAffiliationCsv, getPurposeCsv } = useApiPortals();

    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '이용자 통계') {
            response = await getUserActivityCsv(useType, today);
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '방문자 소속 조직') {
            response = await getVisitorAffiliationCsv(useType, today);
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '데이터 보고서 다운로드 통계') {
            response = await getDataReportCsv(useType, today);
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else if (title === '데이터 활용 목적') {
            response = await getPurposeCsv(useType, today);
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } else
        
        if (fileName) {
            const blob = new Blob([response], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fileName} ${today}.csv`;
            link.click();
            URL.revokeObjectURL(link.href);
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
    today: string;
};

export const TableCsvDownloader = ({ title, useType, today }: TableDownloadCsvProps) => {
    const { getPopularityEntrysCsv } = useApiPortals();

    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '인기표준데이터 조회') {
            response = await getPopularityEntrysCsv(useType, today);
            fileName = useType === 'day' ? `일별 ${title} 조회` : useType === 'month' ? `월별 ${title} 조회` : `연별 ${title} 조회`;
        } 

        console.log(fileName);
        
        if (fileName) {
            const blob = new Blob([response], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fileName} ${today}.csv`;
            link.click();
            URL.revokeObjectURL(link.href);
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

    const handleDownload = async () => {
        let response = new Blob();
        let fileName = '';

        if (title === '표준데이터 증감 추이') {
            response = await getStdVariationTrendCsv(upCodeId, startYear, endYear);
            fileName = `${title}_${startYear}-${endYear}.csv`;
        }

        if (fileName) {
            const blob = new Blob([response], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${fileName}`;
            link.click();
            URL.revokeObjectURL(link.href);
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
