import Button from '@/components/ui/new-cms/Button';
import Image from 'next/image';

interface Props {
    title: string;
    content?: string;
}

const TranslateButton = ({ title, content }: Props) => {
    //TODO: 번역 기능 구현 후 button onClick 추가
    // const onTranslate = ({ content }: { content: string }) => {
    // };

    return (
        <Button width="w-[134px]" fontWeight="bold" className="flex gap-1 px-2" leftIcon={<Image src="/cms/assets/newIcon/translate.svg" alt="translate" width={16} height={16} />}>
            {title}
        </Button>
    );
};

export default TranslateButton;
