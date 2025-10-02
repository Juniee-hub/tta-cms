import Title from '@/components/ui/new-cms/Title';

interface Props {
    title: string;
}

//TODO: 추후 통계 영역 크기 지정 및 통계 api 연결 필요
const StatisticsResultReport = ({ title }: Props) => {
    return (
        <>
            <Title>{title} 통계</Title>
            <section></section>
        </>
    );
};

export default StatisticsResultReport;
