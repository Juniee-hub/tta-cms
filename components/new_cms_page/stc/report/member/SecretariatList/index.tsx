'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';

const TITLE = `위원회 사무국 명단`;

const SecretariatList = () => {
    const mockData = [
        {
            위원회명: `표준총회`,
            위원회코드: `TA`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `운영위원회`,
            위원회코드: `CC`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `프로젝트조정위원회`,
            위원회코드: `PCG`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `전략계획위원회`,
            위원회코드: `SPC.`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `IPR 전문위원회`,
            위원회코드: `WGSPC3`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `작업방법 전문위원회`,
            위원회코드: `WGSPC5`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `RCS 연동 실무반`,
            위원회코드: `WG11051`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `표준총회`,
            위원회코드: `TA`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `표준총회`,
            위원회코드: `TA`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
        },
        {
            위원회명: `표준총회`,
            위원회코드: `TA`,
            담당자1: '담당자명',
            담당자2: '담당자명',
            담당자3: '담당자명',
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

export default SecretariatList;
