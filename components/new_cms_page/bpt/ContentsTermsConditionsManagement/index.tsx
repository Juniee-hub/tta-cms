'use client';

import Title from '@/components/ui/new-cms/Title';
import SubTitle from '@/components/ui/new-cms/SubTitle';
import BottomSection from './BottomSection';
import EditorSection from './EditorSection';

const ContentsTermsConditionsManagement = () => {
    //TODO: 저장 기능 추가
    const onSaveContents = () => {};

    return (
        <>
            <Title>약관관리</Title>
            <SubTitle>개인정보 수집 이용 동의</SubTitle>
            <EditorSection />
            <BottomSection onSaveContents={onSaveContents} />
        </>
    );
};

export default ContentsTermsConditionsManagement;
