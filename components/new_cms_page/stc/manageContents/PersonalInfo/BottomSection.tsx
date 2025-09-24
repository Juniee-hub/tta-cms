'use client';
import Button from '@/components/ui/new-cms/Button';
export default function BottomSection() {
    function handleSave() {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 저장 이벤트 추가
        }
    }
    return (
        <div className="flex justify-end">
            <Button width="w-[120px]" fontWeight="bold" onClick={handleSave} variant="navy">
                저장
            </Button>
        </div>
    );
}
