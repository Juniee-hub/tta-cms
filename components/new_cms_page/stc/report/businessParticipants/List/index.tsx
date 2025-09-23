'use client';
import PageContentInnerContainer from '@/components/new_cms/stc/container/PageContentInnerContainer';
import EditorArea from '@/components/new_cms/stc/feature/EditorArea';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';

const TITLE = `사업참가자 명단`;

const List = () => {
    const mockData = [
        {
            단체명: `단체명`,
            참가구분: `기타`,
            업체구분: `협회/단체`,
            상태: `납입완료`,
            자격정지: ``,
            구좌수: ``,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `기타`,
            상태: `납입유예`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `협회/단체`,
            상태: `투표권 상실`,
            자격정지: ``,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `외국업체`,
            상태: `자격정지`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `연구소`,
            상태: `제명`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `기타`,
            상태: `탈퇴`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `일반업체`,
            상태: `납입완료`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `기타`,
            상태: `납입유예`,
            자격정지: ``,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `기타`,
            상태: `투표권 상실`,
            자격정지: `Y`,
            구좌수: `1`,
        },
        {
            단체명: `단체명`,
            참가구분: `정회원사`,
            업체구분: `기타`,
            상태: `자격정지`,
            자격정지: `Y`,
            구좌수: `1`,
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

export default List;
