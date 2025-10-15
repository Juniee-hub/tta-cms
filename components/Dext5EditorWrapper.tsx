'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// 1) 원본 컴포넌트 동적 로드 (동일)
const BaseEditor = dynamic(() => import('dext5editor-react').then((mod) => ({ default: mod.DEXT5Editor })), { ssr: false });

// 2) 전역 설정 주입 → 이후 에디터 렌더
//    (모든 인스턴스에 공통 적용: XSS 방지 on + script 태그 제거 + 모든 이벤트 제거)
let injected = false;

type Dext5EditorProps = React.ComponentProps<typeof BaseEditor>;

export default function Dext5Editor(props: Dext5EditorProps) {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        // 이미 설정한 적 있으면 스킵
        if (injected) {
            setReady(true);
            return;
        }

        // dext5editor-react가 로드되면 window.DEXT5가 생깁니다.
        const tryInject = () => {
            const DEXT5 = (window as any).DEXT5;
            if (!DEXT5 || !DEXT5.config) return false;

            // === 여기서 전역 설정 ===
            DEXT5.config.zXssUse = '1'; // XSS 방지 사용
            DEXT5.config.zXssRemoveTags = 'script'; // 제거할 태그
            DEXT5.config.zXssRemoveEvents = 'all'; // 제거할 이벤트 (모든 on* 속성)

            injected = true;
            return true;
        };

        // 즉시 시도 후, 아직이면 소규모 폴링으로 1~2회 더 시도
        if (tryInject()) {
            setReady(true);
            return;
        }
        const id = window.setInterval(() => {
            if (tryInject()) {
                window.clearInterval(id);
                setReady(true);
            }
        }, 50);

        // 안전 정리
        return () => window.clearInterval(id);
    }, []);

    // 전역 설정이 들어갈 때까지 에디터 생성 지연
    if (!ready) return null; // 필요 시 스켈레톤/스피너로 바꿔도 됩니다.

    // 설정이 끝난 뒤 실제 에디터 렌더
    return <BaseEditor {...props} />;
}
