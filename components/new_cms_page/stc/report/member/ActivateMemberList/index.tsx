'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';

const TITLE = `(활동중인) 전체 위원 명단`;

const ActivateMemberList = () => {
    const mockData = [
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
        },
        {
            성명: `성명`,
            소속기관: `기관`,
            부서명: `부서명`,
            직위: `교수`,
            전화번호: `000-0000-0000`,
            휴대폰번호: `000-0000-0000`,
            Email: `email@email.com`,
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

export default ActivateMemberList;
