'use client';

import Title from '@/components/ui/new-cms/Title';
import FileSection from './FileSection';
import BottomSection from './BottomSection';

const ContentsOrganizationChartOfTandardizationCommittee = () => {
    //TODO: 저장 기능 추가
    const onSaveContents = () => {};

    return (
        <>
            <Title>표준화위원회 조직도</Title>
            <FileSection />
            <BottomSection onSaveContents={onSaveContents} />
        </>
    );
};

export default ContentsOrganizationChartOfTandardizationCommittee;
