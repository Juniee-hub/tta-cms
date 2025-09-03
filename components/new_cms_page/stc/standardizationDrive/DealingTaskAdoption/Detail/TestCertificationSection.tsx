'use client';
import { cn } from '@/lib/utils';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';

const TITLE = `시험인증 관련`;
const INNER_TITLE = (
    <>
        (참고 : 국가표준인증종합센터(
        <a href="https://www.standard.go.kr" target="_blank" rel="noopener noreferrer" className="underline">
            www.standard.go.kr
        </a>
        ) - 인증제도 - 인증제도 검색)
    </>
);

export default function TestCertificationSection() {
    const styles = { innerTitle: `text-[16px] font-normal` };
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `시험표준의 필요성` },
            content: <DataContent>있음</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `(1) 활용 구분` },
            content: <DataContent>현재 본 표준이 시험인증 제도에 기준으로 활용되고 있음</DataContent>,
        },
        [
            {
                title: {
                    width: 'w-[210px]',
                    title: `(2) 관련 인증제도 종류\n(중복 선택 가능)`,
                },
                content: <DataContent>법적강제의무인증</DataContent>,
            },
            {
                title: {
                    width: 'w-[210px]',
                    title: `인증명`,
                },
                content: <DataContent>인증명</DataContent>,
            },
            {
                title: {
                    width: 'w-[210px]',
                    title: `관련법령(고시 등)`,
                },
                content: <DataContent>관련 범령</DataContent>,
            },
        ],
        {
            title: {
                width: 'w-[210px]',
                title: `나. 시험표준 관련`,
            },
            content: <DataContent>있음</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `관련 구분` },
            content: <DataContent>본 표준에 시험방법 내용 포함</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `오픈소스 연계 표준 여부`, isSub: true },
            content: <DataContent>관련 있음</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `국가표준 추진 여부`, isSub: true },
            content: <DataContent>있음</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `기타 특이사항`, isSub: true },
            content: <DataContent>txt</DataContent>,
        },
    ];
    return (
        <div>
            <SectionTitle isSub={true}>
                {TITLE}
                <span className={cn(styles.innerTitle)}> {INNER_TITLE}</span>
            </SectionTitle>
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
