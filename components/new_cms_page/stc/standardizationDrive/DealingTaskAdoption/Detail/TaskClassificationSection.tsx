'use client';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import InfoLabel from '@/components/new_cms/stc/feature/InfoLabel';
import RowContainer from '@/components/new_cms/stc/table/content/RowContainer';
import GrayLabelContent from '@/components/new_cms/stc/table/content/GrayLabelContent';
import FileDownload from '@/components/new_cms/common/form/FileDownload';
const TITLE = `과제구분`;

export default function TaskClassificationSection() {
    const fakeFile = new File(['Hello, this is a test file.'], '준용표준 첨부파일.pdf', {
        type: 'text/plain',
    });
    const INFO_DATA = [`표준`, `개정`, `국문표준`];
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `준용(인용) 표준` },
            content: <DataContent>준용 표준</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `주 준용표준` },
            content: (
                <>
                    <RowContainer noBorder={true}>
                        <GrayLabelContent label="기구명">
                            <DataContent>‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준명">
                            <DataContent>‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준번호">
                            <DataContent>00000000</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="제정년월">
                            <DataContent>YYYY-MM-DD</DataContent>
                        </GrayLabelContent>
                    </RowContainer>
                </>
            ),
        },
        {
            title: {
                width: 'w-[210px]',
                title: `부 준용표준\n(복수준용표준의 경우)`,
            },
            content: (
                <>
                    <RowContainer noBorder={true}>
                        <GrayLabelContent label="기구명">
                            <DataContent>‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준명">
                            <DataContent>‘기구명 예시’</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="표준번호">
                            <DataContent>00000000</DataContent>
                        </GrayLabelContent>
                        <GrayLabelContent label="제정년월">
                            <DataContent>YYYY-MM-DD</DataContent>
                        </GrayLabelContent>
                    </RowContainer>
                </>
            ),
        },
        {
            title: {
                width: 'w-[210px]',
                title: `준용(인용) 내용`,
            },
            content: <DataContent>‘준용 내용 입력 테스트’</DataContent>,
        },
        [
            {
                title: { width: 'w-[210px]', title: `준용표준 저작권 확인` },
                content: <DataContent>있음</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `첨부파일` },
                content: <FileDownload file={fakeFile} />,
            },
        ],
        {
            title: {
                width: 'w-[210px]',
                title: `증빙 미첨부 사유 및\n확인 계획`,
            },
            content: <DataContent>-</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `신속과제` },
            content: <DataContent>a. 신속과제 추진사유: 사용자가 작성한 추진사유{'\n'}b. 특례처리 (식속과제) 증빙자료: 파일없음</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `내용요약`,
            },
            content: <DataContent>‘내용 요약 테스트’</DataContent>,
        },
        {
            title: {
                width: 'w-[210px]',
                title: `키워드(표준검색용)`,
                isSub: true,
            },
            content: <DataContent>사용자가 작성한 키워드. Test 등등</DataContent>,
        },
    ];
    return (
        <div>
            <SectionTitle isSub={true}>{TITLE}</SectionTitle>
            <InfoLabel data={INFO_DATA} />
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
