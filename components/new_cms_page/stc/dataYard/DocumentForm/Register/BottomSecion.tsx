'use client';
import { useRouter } from 'next/navigation';

export default function BottomSection() {
    const router = useRouter();
    function onClickListButton() {
        router.push('/apps/STC/dataYard/documentForm');
    }
    function onClickRegisterButton() {
        if (window.confirm('등록 하시겠습니까?')) {
            //TODO: 등록 이벤트 추가
            router.push('/apps/STC/dataYard/documentForm');
        }
    }
    return (
        <></>
    );
}
