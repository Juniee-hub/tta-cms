'use client';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

const BottomSection = () => {
    const router = useRouter();

    function onClickListButton() {
        router.push('/stc/managePersonalHistory');
    }

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `start`,
                    mt: `mt-0`,
                    left: (
                        <Button width="w-[120px]" fontWeight="bold" variant="default" onClick={onClickListButton}>
                            목록
                        </Button>
                    ),
                }}
            />
        </>
    );
};

export default BottomSection;
