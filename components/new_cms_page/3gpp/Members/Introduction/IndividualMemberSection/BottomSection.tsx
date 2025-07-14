import Button from '@/components/ui/new-cms/Button';

interface Props {
    actions: {
        add: () => void;
        save: () => void;
    };
}

const BottomSection = ({ actions }: Props) => {
    return (
        <section className="mt-8 flex gap-3">
            <Button width="w-[120px]" fontWeight="bold" variant="blue" onClick={actions.add}>
                OP추가
            </Button>

            <Button width="w-[120px]" fontWeight="bold" variant="navy" onClick={actions.save}>
                저장
            </Button>
        </section>
    );
};

export default BottomSection;
