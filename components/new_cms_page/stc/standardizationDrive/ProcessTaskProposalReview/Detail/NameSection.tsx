import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import ContentContainer from '@/components/new_cms/stc/table/content/ContentContainer';
import BlueLabelContent from '@/components/new_cms/stc/table/content/BlueLabelContent';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';

export default function NameSection() {
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `표준화 과제명` },
            content: (
                <>
                    <ContentContainer>
                        <BlueLabelContent label="국문">
                            <DataContent>표준화과제명 국문 예시 텍스트</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                    <ContentContainer isBorder={false}>
                        <BlueLabelContent label="영문">
                            <DataContent>표준화과제명 영문 예시 텍스트</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                </>
            ),
            contentClassName: 'p-0',
        },
    ];

    return <TitleLeftTable data={TABLE_DATA} />;
}
