'use client';

import Title from '@/components/ui/new-cms/Title';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { useRouter } from 'next/navigation';
import { ISO } from '@/constants/routes';

const CommitteeIntroduction = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(ISO.COMMITTEE_INTRODUCTION);
    };

    //TODO: 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };
    return (
        <>
            <Title>위원회 소개 관리</Title>
            <EditorLayout onSave={onSave} />
        </>
    );
};

export default CommitteeIntroduction;
