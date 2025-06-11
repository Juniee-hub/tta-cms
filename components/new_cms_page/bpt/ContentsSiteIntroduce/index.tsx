'use client';

import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import EditorSection from './EditorSection';

const ContentsSiteIntroduce = () => {
    const onSaveContents = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 저장 기능 추가
        }
    };

    return (
        <>
            <Title>사이트 소개</Title>
            <EditorSection />
            <BottomSection onSaveContents={onSaveContents} />
        </>
    );
};

export default ContentsSiteIntroduce;
