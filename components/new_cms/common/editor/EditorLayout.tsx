import Button from '@/components/ui/new-cms/Button';

interface Props {
    onSave?: () => void;
}

const EditorLayout = ({ onSave }: Props) => {
    return (
        <div className="flex flex-col items-end">
            <section className="my-6 flex h-[708px] w-[1580px] items-center justify-center rounded-lg border text-center">웹 에디터 영역입니다.</section>
            <Button width="w-[120px]" variant="navy" fontWeight="bold" onClick={onSave}>
                저장
            </Button>
        </div>
    );
};

export default EditorLayout;
