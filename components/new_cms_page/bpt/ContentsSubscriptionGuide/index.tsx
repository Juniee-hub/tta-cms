'use client';

import Title from '@/components/ui/new-cms/Title';
import VideoSection from './VideoSection';
import BottomSection from './BottomSection';
import EditorSection from './EditorSection';

const ContentsSubscriptionGuide = () => {
    const onSaveContents = () => {
        const isConfirmed = window.confirm('저장 하시겠습니까?');
        if (isConfirmed) {
            //TODO: 저장 기능 추가
        }
    };

    return (
        <>
            <Title>사업참가 가입안내</Title>
            <VideoSection />
            <EditorSection />
            <BottomSection onSaveContents={onSaveContents} />
        </>
    );
};

export default ContentsSubscriptionGuide;
