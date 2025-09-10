'use client';

import Title from '@/components/ui/new-cms/Title';
import { useRef } from 'react';
import BottomSection from './BottomSection';
import TableSection from './TableSection';

const MailTemplateManageMentDetail = () => {
    // TableSection이 넘겨주는 제출 함수를 담아둘 ref
    const submitRef = useRef<null | (() => Promise<void>)>(null);

    return (
        <>
            <Title>템플릿 관리</Title>
            {/* TableSection이 mount될 때 bindSubmit로 제출 함수를 전달해 줌 */}
            <TableSection bindSubmit={(fn) => (submitRef.current = fn)} />
            {/* BottomSection은 이 함수를 받아 모달 onOk에서 실행 */}
            <BottomSection
                onSubmitClick={async () => {
                    await submitRef.current?.();
                }}
            />
        </>
    );
};

export default MailTemplateManageMentDetail;
