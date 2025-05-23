'use client';

import Title from '@/components/ui/new-cms/Title';
import VideoSection from './VideoSection';
import BottomSection from './BottomSection';
import EditorSection from './EditorSection';

const ContentsSubscriptionGuide = () => {
    //TODO: 저장 기능 추가
    const onSaveContents = () => {};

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
