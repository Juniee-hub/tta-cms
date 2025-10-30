'use client';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

export default function BottomSection() {
    function onClickSaveButton() {
        if (window.confirm('저장하시겠습니까?')) {
            //TODO: 저장 이벤트 추가
        }
    }
    return (
        <BottomContainer
            variant="buttons"
            buttons={{
                justify: `end`,
                mt: `mt-0`,

                right: (
                    <Button width="w-[120px]" fontWeight="bold" onClick={onClickSaveButton} variant="navy">
                        저장
                    </Button>
                ),
            }}
        />
    );
}
