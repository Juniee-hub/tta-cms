'use client';

import Title from '@/components/ui/new-cms/Title';
import FileSection from './FileSection';
import BottomSection from './BottomSection';

const ContentsOrganizationChartOfTandardizationCommittee = () => {
    const onSaveContents = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 저장 기능 추가
        }
    };
    const onDeletedContents = () => {
        const isConfirmed = window.confirm('삭제 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 삭제 기능 추가
        }
    };

    return (
        <>
            <Title>표준화위원회 조직도</Title>
            <FileSection />
            <BottomSection onSaveContents={onSaveContents} onDeleteContents={onDeletedContents} />
        </>
    );
};

export default ContentsOrganizationChartOfTandardizationCommittee;
