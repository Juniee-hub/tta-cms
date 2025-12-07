'use client';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/new-cms/Button';
import { BottomContainer } from '@/components/new_cms/stc/container';

interface Props {
    iprPromiseDetail?: any;
}

export default function BottomSection({ iprPromiseDetail }: Props) {
    const router = useRouter();

    const styles = { ctn: `flex justify-between items-center`, innerCtn: `flex items-center gap-3` };
    const onClickListButton = () => {
        router.push('/stc/iprProcessing/writtenManageSubmissions');
    };

    return (
        <>
            <BottomContainer
                variant="buttons"
                buttons={{
                    justify: `between`,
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
}
