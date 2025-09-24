'use client';
import { useId } from 'react';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import RowContainer from '@/components/new_cms/stc/table/content/RowContainer';
import GrayLabelContent from '@/components/new_cms/stc/table/content/GrayLabelContent';
import FileDownload from '@/components/new_cms/common/form/FileDownload';
import BlueLabelContent from '@/components/new_cms/stc/table/content/BlueLabelContent';

export default function TableSection() {
    const id = useId();
    const ContactTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `성명` },
                content: <DataContent>성명 (표출)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `소속명` },
                content: <DataContent>PG201 (표출)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `부서` },
                content: <DataContent>부서명 (표출)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `직위` },
                content: <DataContent>직위명 (표출)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `연락처` },
                content: <DataContent>010-0000-0000</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `이메일` },
                content: <DataContent>email@email.com</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `주소` },
                content: <DataContent>경기도 성남시 분당구 분당로 47 한국정보통신기술협회</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `비고` },
                content: <DataContent>비고 내용</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `PIN 번호` },
                content: <DataContent>*****</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `관련 표준화 위원회`, isSub: true },
                content: <DataContent>광전송 프로젝트그룹 (PG201)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `제안자 정보` },
                content: (
                    <>
                        <RowContainer>
                            <GrayLabelContent label="소속">
                                <DataContent className="w-[575px]">소속명</DataContent>
                            </GrayLabelContent>
                            <GrayLabelContent label="성명">
                                <DataContent className="w-[575px]">홍길동 (연락책임자)</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer>
                            <GrayLabelContent label="소속">
                                <DataContent className="w-[575px]">소속명</DataContent>
                            </GrayLabelContent>
                            <GrayLabelContent label="성명">
                                <DataContent className="w-[575px]">홍길동 (연락책임자)</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                        <RowContainer noBorder={true}>
                            <GrayLabelContent label="소속">
                                <DataContent className="w-[575px]">소속명</DataContent>
                            </GrayLabelContent>
                            <GrayLabelContent label="성명">
                                <DataContent className="w-[575px]">홍길동 (연락책임자)</DataContent>
                            </GrayLabelContent>
                        </RowContainer>
                    </>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `제안번호` },
                content: <DataContent>0000-A0000</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `제안표준명` },
                content: <DataContent>국문: USD 포맷 기반의 야외 문화유산{'\n'} 영문: Metadata for recording</DataContent>,
            },
        ];

        return (
            <div>
                <SectionTitle isSub={true}>연락책임자</SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    const TaskClassificationTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `준용(인용) 표준` },
                content: <DataContent>준용 표준</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `주 준용표준` },
                content: (
                    <div className="flex items-center gap-[24px]">
                        <GrayLabelContent label="기구명" className="whitespace-nowrap">
                            <DataContent className="w-[223.5px]">‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준명" className="whitespace-nowrap">
                            <DataContent className="w-[223.5px]">‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준번호" className="whitespace-nowrap">
                            <DataContent className="w-[210.5px]">00000000</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="제정년월" className="whitespace-nowrap">
                            <DataContent className="w-[210.5px]">YYYY-MM-DD</DataContent>
                        </GrayLabelContent>
                    </div>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `부 준용표준\n(복수준용표준의 경우)` },
                content: (
                    <div className="flex items-center gap-[24px]">
                        <GrayLabelContent label="기구명" className="whitespace-nowrap">
                            <DataContent className="w-[223.5px]">‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준명" className="whitespace-nowrap">
                            <DataContent className="w-[223.5px]">‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준번호" className="whitespace-nowrap">
                            <DataContent className="w-[210.5px]">00000000</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="제정년월" className="whitespace-nowrap">
                            <DataContent className="w-[210.5px]">YYYY-MM-DD</DataContent>
                        </GrayLabelContent>
                    </div>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `준용(인용) 내용` },
                content: <DataContent>‘준용 내용 입력 테스트’</DataContent>,
            },
            [
                {
                    title: { width: `w-[210px]`, title: `준용표준 저작권 확인` },
                    content: <DataContent>있음</DataContent>,
                },
                {
                    title: { width: `w-[210px]`, title: `첨부파일` },
                    content: <FileDownload file={new File(['Hello World'], '준용표준 첨부파일.pdf', { type: 'application/pdf' })} />,
                },
            ],
            {
                title: { width: `w-[210px]`, title: `증빙 미첨부 사유 및\n확인 계획` },
                content: <DataContent>-</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `신속과제` },
                content: <DataContent>a. 신속과제 추진사유: 사용자가 작성한 추진사유{'\n'}b. 특례처리 (식속과제) 증빙자료: 파일없음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `내용요약` },
                content: <DataContent>‘내용 요약 테스트’</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `키워드(표준검색용)`, isSub: true },
                content: <DataContent>사용자가 작성한 키워드. Test 등등</DataContent>,
            },
        ];

        const tags = ['표준', '개정', '국문표준'];

        return (
            <div>
                <SectionTitle isSub={true}>과제구분</SectionTitle>
                <div className="flex grow items-center  gap-[34px] self-stretch bg-white px-6 py-[20.5px]">
                    {tags.map((tag, idx) => (
                        <div key={idx + id + `tag`} className="flex items-center gap-2.5">
                            <span className="block h-[5px] w-[5px] rounded-full bg-[#256EF4]"></span>
                            <p className="text-[15px] font-medium  text-[#1e2124]">{tag}</p>
                        </div>
                    ))}
                </div>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    const CommonInfoTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `제안목적` },
                content: <DataContent>이 표준을 제안하게 된 목적을 기재해주십시오</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `추진경위` },
                content: <DataContent>이 표준을 제안하기까지의 간략한 추진경위를 기대해주십시오</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `표준활용 예상성과\n(구체적으로 기재)` },
                content: (
                    <DataContent>
                        이 표준이 제정될 시 예상되는 성과에 대해 기재해주시기 바랍니다.{'\n'}Ex. 정부 기술고시 및 법 제도{'\n'} ex. 이 표준을 제정하려면 A 산업에 ~~ 체계를 마련하여 ~~하는데 기여할 수
                        있음 등
                    </DataContent>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `추제안초안의 종류\n(중복선택 가능)진경위` },
                content: <DataContent>제안초안01</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `정보통신분류` },
                content: (
                    <DataContent>
                        기능 Domain 분류{'\n'}대분류: 분류 분류      소분류: 분류 분류{'\n'}
                        {'\n'}Technology Domain 분류{'\n'}대분류: 분류 분류      소분류: 분류 분류
                    </DataContent>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `적용범위` },
                content: <DataContent>주: (필수)제안하는 표준 기술이 적용되는 산업계(대상) 및 서비스, 범위 등을 기술해주십시오{'\n'}부: (선택)</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `표준구현 제품/서비스명\n(회사명 및 서비스명을 구체\n적으로 기재)` },
                content: <DataContent>해당 없음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `표준화 추진 일정\n(표준(안) 작성시기)` },
                content: (
                    <BlueLabelContent label="목표 완료일" width="w-auto">
                        <DataContent>YYYY.MM.DD</DataContent>
                    </BlueLabelContent>
                ),
            },
            {
                title: { width: `w-[210px]`, title: `표준화 도입 시기` },
                content: <DataContent>6개월 이내</DataContent>,
            },
        ];

        return (
            <div>
                <SectionTitle isSub={true} className="mb-[10px] flex" isBorder={false}>
                    일반사항
                </SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    const TestCertifyTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `시험표준의 필요성` },
                content: <DataContent>있음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `(1) 활용 구분` },
                content: <DataContent>현재 본 표준이 시험인증 제도에 기준으로 활용되고 있음</DataContent>,
            },
            [
                {
                    title: {
                        width: `w-[210px]`,
                        title: `(2) 관련 인증제도 종류\n(중복 선택 가능)`,
                    },
                    content: <DataContent>법적강제의무인증</DataContent>,
                },
                {
                    title: {
                        width: `w-[210px]`,
                        title: `인증명`,
                    },
                    content: <DataContent>인증명</DataContent>,
                },
                {
                    title: {
                        width: `w-[210px]`,
                        title: `관련법령(고시 등)`,
                    },
                    content: <DataContent>관련 범령</DataContent>,
                },
            ],
            {
                title: { width: `w-[210px]`, title: `나. 시험표준 관련` },
                content: <DataContent>있음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `관련 구분` },
                content: <DataContent>본 표준에 시험방법 내용 포함</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `오픈소스 연계 표준 여부`, isSub: true },
                content: <DataContent>관련 있음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `국가표준 추진 여부`, isSub: true },
                content: <DataContent>있음</DataContent>,
            },
            {
                title: { width: `w-[210px]`, title: `기타 특이사항`, isSub: true },
                content: <DataContent>txt</DataContent>,
            },
        ];

        return (
            <div>
                <SectionTitle isSub={true} className="mb-[10px] flex" isBorder={false}>
                    시험인증 관련 &nbsp;
                    <p className="text-[16px] font-normal">
                        (참고 : 국가표준인증종합센터(<span className="underline">www.standard.go.kr</span>) - 인증제도 - 인증제도 검색)
                    </p>
                </SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    const IntellectualPropertyRightsTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `관련여부` },
                content: <DataContent>관련 있음</DataContent>,
            },
        ];

        return (
            <div>
                <SectionTitle isSub={true} className="mb-[10px] flex" isBorder={false}>
                    지식재산권 관련 사항 &nbsp;
                    <p className="text-[16px] font-normal">(관련있는 지식재산권에 대해 취급 확약서(지식재산권 인지자) 양식 작성 후 우편제출)</p>
                </SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    const AdminTable = () => {
        const TABLE_DATA = [
            {
                title: { width: `w-[210px]`, title: `신청방법` },
                content: <DataContent>웹신청</DataContent>,
            },
        ];

        return (
            <div>
                <SectionTitle isSub={true} className="mb-[10px] flex" isBorder={false}>
                    관리자용
                </SectionTitle>
                <TitleLeftTable data={TABLE_DATA} variant="blue" />
            </div>
        );
    };

    return (
        <>
            <ContactTable />
            <TaskClassificationTable />
            <CommonInfoTable />
            <TestCertifyTable />
            <IntellectualPropertyRightsTable />
            <AdminTable />
        </>
    );
}
