import Button from '@/components/ui/new-cms/Button';

interface Props {
    onSaveContents: () => void;
}

const BottomSection = ({ onSaveContents }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-end gap-[12px] self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onSaveContents}>
                삭제
            </Button>
            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onSaveContents}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
