'use client';

import { useState } from 'react';
import Pagination from '@/components/new_cms/common/Pagination';
import Button from '@/components/ui/new-cms/Button';
import LinkButton from '@/components/ui/new-cms/LinkButton';
import { ISO } from '@/constants/routes';
import { PlusIcon } from '@radix-ui/react-icons';
import GDAuthorityReleaseModalContent from './GDAuthorityReleaseModalContent';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    selectedRows: string[]; // no 값들의 배열
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, selectedRows }: Props) => {
    const [isReleaseModalOpen, setIsReleaseModalOpen] = useState(false);

    const handleRelease = () => {
        if (selectedRows.length === 0) {
            // 선택된 항목이 없을 때는 모달을 열지 않음
            return;
        }
        console.log('🔵 [GD 해제] 모달 열기:', { selectedRows, count: selectedRows.length });
        setIsReleaseModalOpen(true);
    };

    // 총 페이지 수 계산 (API에서 totalPages를 받지만, 계산도 가능)
    const totalPages = Math.ceil(totalCount / renderCount);

    return (
        <section className="mt-[34px] flex items-center justify-between self-stretch">
            <div className="w-64" />
            <Pagination
                totalPage={totalPages}
                currentPage={currentPage}
                onPageChange={onPageChange}
                renderCount={renderCount}
            />
            <div className="flex w-64 gap-3">
                <Button width="w-[120px]" variant="red" fontWeight="bold" onClick={handleRelease}>
                    GD 해제
                </Button>
                <LinkButton width="w-[120px]" variant="navy" fontWeight="bold" href={`${ISO.GD}/create`} leftIcon={<PlusIcon className="size-5" />}>
                    GD 등록
                </LinkButton>
            </div>
            <GDAuthorityReleaseModalContent
                isOpen={isReleaseModalOpen}
                onClose={() => setIsReleaseModalOpen(false)}
                selectedNos={selectedRows.map(no => Number(no))}
            />
        </section>
    );
};

export default BottomSection;
