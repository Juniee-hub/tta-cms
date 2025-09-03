import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';

const TITLE = `일반사항`;

export default function GeneralMattersSection() {
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `제안목적` },
            content: <DataContent>이 표준을 제안하게 된 목적을 기재해주십시오</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `추진경위` },
            content: <DataContent>이 표준을 제안하기까지의 간략한 추진경위를 기대해주십시오</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `표준활용 예상성과\n(구체적으로 기재)`,
            },
            content: (
                <DataContent>
                    이 표준이 제정될 시 예상되는 성과에 대해 기재해주시기 바랍니다.{'\n'}Ex. 정부 기술고시 및 법 제도{'\n'}ex. 이 표준을 제정하려면 A 산업에 ~~ 체계를 마련하여 ~~하는데 기여할 수 있음
                    등
                </DataContent>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `제안초안의 종류\n(중복선택 가능)` },
            content: <DataContent>제안초안01</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `정보통신분류` },
            content: (
                <div className="flex flex-col gap-[24px]">
                    <DataContent>
                        기능 Domain 분류{'\n'}대분류: 분류 분류      소분류: 분류 분류{'\n'}
                    </DataContent>
                    <DataContent>Technology Domain 분류{'\n'}대분류: 분류 분류      소분류: 분류 분류</DataContent>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `적용범위` },
            content: <DataContent>주: (필수)제안하는 표준 기술이 적용되는 산업계(대상) 및 서비스, 범위 등을 기술해주십시오{'\n'}부: (선택)</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `표준구현 제품/서비스명\n(회사명 및 서비스명을 구체\n적으로 기재)주소`,
            },
            content: <DataContent>해당 없음</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `표준화 추진 일정\n(표준(안) 작성시기)`,
            },
            content: (
                <div className="flex items-center gap-[10px]">
                    <p className="text-[15px] font-semibold  text-[#052561]">목표 완료일</p>
                    <DataContent>YYYY.MM.DD</DataContent>
                </div>
            ),
        },
        {
            title: { width: 'w-[210px]', title: `표준화 도입 시기` },
            content: <DataContent>6개월 이내</DataContent>,
        },
    ];
    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
