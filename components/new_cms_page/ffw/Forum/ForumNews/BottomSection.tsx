'use client';
import Pagination from '@/components/new_cms/common/Pagination';
import { CheckboxType } from '@/components/new_cms_page/ffw/Forum/ForumNews/index';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { PlusIcon } from '@radix-ui/react-icons';
import { usePathname } from 'next/navigation';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    handleCheckboxChange: <T extends CheckboxType>(page: T) => void;
    renderCount: number;
}

export const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, handleCheckboxChange }: Props) => {
    const usePath = usePathname();
    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="flex gap-3">
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    onClick={() => {
                        handleCheckboxChange('hide');
                    }}
                >
                    선택 숨김
                </Button>
                <Button
                    width="w-[120px]"
                    fontWeight="bold"
                    variant="blue"
                    onClick={() => {
                        handleCheckboxChange('complete');
                    }}
                >
                    선택 완료
                </Button>
            </div>
            <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />
            <div className="flex gap-3">
                <Button width="w-[120px]" className="border-none" />
                <LinkButton width="w-[120px]" fontWeight="bold" variant="navy" leftIcon={<PlusIcon className="size-5" />} href={`${usePath}/create`}>
                    등록
                </LinkButton>
            </div>
        </section>
    );
};
