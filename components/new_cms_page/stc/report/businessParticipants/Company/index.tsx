'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';

const TITLE = `회사별 참여위원회`;

const Company = () => {
    const mockData = [
        {
            회사명: `회사명`,
            positions: [`TA`],
            committeeNames: [`표준총회`],
        },
        {
            회사명: `회사명`,
            positions: [`TA`, `PG1001`],
            committeeNames: [`표준총회`, `사물인터넷/스마트시티 플랫폼 프로젝트 그룹`],
        },
        {
            회사명: `회사명`,
            positions: [`TA`],
            committeeNames: [`표준총회`],
        },
        {
            회사명: `회사명`,
            positions: [`TA`, `PG1001`, `PG1001`, `PG1001`],
            committeeNames: [`표준총회`, `위원회명`, `위원회명`, `위원회명`],
        },
        {
            회사명: `회사명`,
            positions: [`TA`],
            committeeNames: [`표준총회`],
        },
    ];

    const mockDataWithId = mockData.map((item, idx) => ({
        ...item,
        id: '0' + idx,
    }));

    return (
        <PageContentInnerContainer>
            <Title>{TITLE}</Title>
            <EditorArea />
            <TableSection mockData={mockDataWithId} />
        </PageContentInnerContainer>
    );
};

export default Company;
