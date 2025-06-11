import Button from '@/components/ui/new-cms/Button';

interface Props {
    onSaveContents: () => void;
}

const BottomSection = ({ onSaveContents }: Props) => {
    return (
        <section className="mt-[34px] flex items-center justify-end self-stretch">
            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={onSaveContents}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
