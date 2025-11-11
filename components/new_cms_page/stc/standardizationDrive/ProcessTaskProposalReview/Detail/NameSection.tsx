'use client';
import { TitleLeftTable, ContentContainer, BlueLabelContent, DataContent } from '@/components/new_cms/stc/table';

interface Props {
    proposalDetail: any;
}

export default function NameSection({
    proposalDetail
}: Props) {
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `표준화 과제명` },
            content: (
                <>
                    <ContentContainer>
                        <BlueLabelContent label="국문">
                            <DataContent>{proposalDetail?.stdName ?? ''}</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                    <ContentContainer isBorder={false}>
                        <BlueLabelContent label="영문">
                            <DataContent>{proposalDetail?.stdName ?? ''}</DataContent>
                        </BlueLabelContent>
                    </ContentContainer>
                </>
            ),
            contentClassName: 'p-0',
        },
    ];

    return <TitleLeftTable data={TABLE_DATA} />;
}
