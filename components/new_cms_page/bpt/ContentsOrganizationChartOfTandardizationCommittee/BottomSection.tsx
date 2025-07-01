import Button from '@/components/ui/new-cms/Button';

interface Props {
    onSaveContents: () => void;
    onDeleteContents: () => void;
}

const BottomSection = ({ onSaveContents, onDeleteContents }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-end gap-[12px] self-stretch">
            <Button width="w-[140px]" fontWeight="bold" variant="red" onClick={onDeleteContents}>
                삭제
            </Button>
            <Button width="w-[140px]" fontWeight="bold" variant="navy" onClick={onSaveContents}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
