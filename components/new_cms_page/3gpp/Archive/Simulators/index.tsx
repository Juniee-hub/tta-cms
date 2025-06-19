'use client';

import { useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import EditorLayout from '@/components/new_cms/common/editor/EditorLayout';
import { THREE_GPP } from '@/constants/routes';

const ArchiveSimulators = () => {
    const router = useRouter();

    const onRedirect = () => {
        router.push(THREE_GPP.ARCHIVE.SIMULATORS);
    };

    //TODO: 저장 기능 추가 시 사용
    const onSave = () => {
        if (window.confirm('저장하시겠습니까?')) {
            onRedirect();
        }
    };

    return (
        <>
            <Title>Archive</Title>
            <EditorLayout onSave={onSave} />
        </>
    );
};

export default ArchiveSimulators;
