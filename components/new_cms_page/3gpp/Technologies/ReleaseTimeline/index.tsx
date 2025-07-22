'use client';

import Title from '@/components/ui/new-cms/Title';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { useRouter } from 'next/navigation';
import { THREE_GPP } from '@/constants/routes';

const TechnologiesReleaseTimeline = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(THREE_GPP.TECHNOLOGIES.RELEASE_TIMELINE);
    };

    //TODO: 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };
    return (
        <>
            <Title>Technologies</Title>
            <EditorLayout onSave={onSave} />
        </>
    );
};

export default TechnologiesReleaseTimeline;
