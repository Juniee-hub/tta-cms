import Title from '@/components/ui/new-cms/Title';
import UsageLabel from './UsageLabel';
import ChartView from './ChartView';
import DefaultView from './DefaultView';

export type SearchType = {
    searchValue: string;
};

export type TapType = '일별' | '주별' | '월별' | '연별' | '전체';

const mockData = {
    chartDefault: Array.from({ length: 10 }, () => ({
        date: 'N월 N일',
        count: 1449,
        home_count: 3002,
        search_count: 2001,
        detail_view_count: 6995,
        click_count: 14,
    })),
    chartTotalState: Array.from({ length: 10 }, () => ({
        date: 'N월 N일',
        new_count: 8,
        correction_count: 19,
        amendment_count: 28,
    })),
    popularSearchValue: Array.from({ length: 10 }, () => ({
        rank: 1,
        search_value: '인기검색어',
        count: 14,
    })),
    termCount: Array.from({ length: 30 }, () => ({
        rank: 1,
        number: '용어번호',
        name: '용어명',
        main_category: '용어사전',
        count: 58,
    })),
};

const columns = {
    chartDefault: [
        { key: 'date', label: '날짜' },
        { key: 'count', label: '접속자 수' },
        { key: 'home_count', label: '초기화면' },
        { key: 'search_count', label: '검색 수' },
        { key: 'detail_view_count', label: '상세 화면' },
        { key: 'click_count', label: '출처 클릭' },
    ],
    chartTotalState: [
        { key: 'date', label: '날짜' },
        { key: 'new_count', label: '신규' },
        { key: 'correction_count', label: '정정' },
        { key: 'amendment_count', label: '개정' },
    ],
    popularSearchValue: [
        { key: 'rank', label: '순위' },
        { key: 'search_value', label: '인기검색어' },
        { key: 'count', label: '검색 수' },
    ],
    termCount: [
        { key: 'rank', label: '순위' },
        { key: 'number', label: '용어번호' },
        { key: 'name', label: '용어명' },
        { key: 'main_category', label: '대분류' },
        { key: 'count', label: '조회수' },
    ],
};

const SectionLineBar = () => {
    return <div className="my-[34px] border-b border-[#E6E8EA]" />;
};

const UsageStatistics = () => {
    return (
        <>
            <Title>통계현황</Title>
            <UsageLabel title="웹(PC)" description="PC 브라우저를 이용하여 사용한 통계" className="mt-5" />
            <ChartView columns={columns.chartDefault} datas={mockData.chartDefault} />
            <SectionLineBar />

            <UsageLabel title="모바일(앱)" description="모바일 기기에서 정보통신용어사전 앱을 이용하여 사용한 통계, 2020년 6월 이전 데이터는 모바일 앱/웹 통합 데이터" />
            <ChartView columns={columns.chartDefault} datas={mockData.chartDefault} />
            <SectionLineBar />

            <UsageLabel title="모바일(웹)" description="모바일 기기에서 브라우저(Chrome/IE)를 이용하여 사용한 통계" />
            <ChartView columns={columns.chartDefault} datas={mockData.chartDefault} />
            <SectionLineBar />

            <UsageLabel title="신규/정정/개정" />
            <ChartView columns={columns.chartTotalState} datas={mockData.chartTotalState} />
            <SectionLineBar />

            <UsageLabel title="인기검색어" description="2020년 11월 이후 정보통신용어사전 통합 검색에 대한 검색 키워드 통계." />
            <DefaultView
                label="popularSearchValue"
                columns={columns.popularSearchValue}
                datas={mockData.popularSearchValue}
                descriptions={[
                    '* 마리너 관리도구 관리 > 로그설정 > 인기검색어 로그 보존 시간에서 관리 가능. (현재 10년, 2020년 11월 ~ 2030년 11월)',
                    '* 홈페이지 메인 화면의 워드 클라우드는 사용자의 용어 상세화면 누적조회수(PV)가 높은 누적 용어 20개,웹 기사에서 크롤링한 키워드를 기반으로 최근 2개월 빈도수가 높은 용어 60개를 기반으로 제공',
                ]}
            />
            <SectionLineBar />

            <UsageLabel title="용어 조회수" description="2021년 5월 이후 용어 상세화면 조회수 (PV), 전체 탭은 2017년 이후 용어 상세화면 누적 조회수." />
            <DefaultView label="viewCount" columns={columns.termCount} datas={mockData.termCount} />
            <SectionLineBar />

            <UsageLabel title="용어 빈도수" description="2017년 이후 웹에서 크롤링한 용어와 TTA 용어사전 매칭 빈도수." />
            <DefaultView
                label="frequencyCount"
                columns={columns.termCount}
                datas={mockData.termCount}
                descriptions={[
                    '* 웹 크롤링 출처 : TTA 내부, 안랩, 네이버, 다음, 아이티뉴스, 블로터, IT월드, 사이언스타임즈, LGCNS, ITFIND.',
                    '* 웹 크롤링 용어 빈도수 외, 최근 2개월간 빈도수가 높은 용어 발굴(신규)로도 활용.',
                ]}
            />
        </>
    );
};

export default UsageStatistics;
