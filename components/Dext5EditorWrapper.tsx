'use client';

import dynamic from 'next/dynamic';

// 핵심: named export → default로 감싸줌
const Dext5Editor = dynamic(() => import('dext5editor-react').then((mod) => ({ default: mod.DEXT5Editor })), { ssr: false });

export default Dext5Editor;
