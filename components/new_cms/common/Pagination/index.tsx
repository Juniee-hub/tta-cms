'use client';

import { useMemo } from 'react';
import { DoubleArrowLeftIcon, DoubleArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from '@radix-ui/react-icons';

interface Props {
    currentPage: number;
    totalPage: number;
    renderCount?: number;
    onPageChange: (pageNumber: number) => void;
}

export default function Pagination({ totalPage, currentPage, renderCount = 1, onPageChange }: Props) {
    const renderPage = useMemo(() => {
        const start = Math.floor((currentPage - 1) / renderCount) * renderCount + 1;
        const end = Math.min(start + renderCount - 1, totalPage);
        return Array.from({ length: end - start + 1 }, (_, i) => start + i);
    }, [currentPage, totalPage, renderCount]);

    const onClickDoublePrevButton = () => {
        if (currentPage - renderCount <= 0) {
            return onPageChange(1);
        }

        onPageChange(currentPage - renderCount);
    };

    const onClickPrevButton = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const onClickNextButton = () => {
        if (currentPage < totalPage) {
            onPageChange(currentPage + 1);
        }
    };

    const onClickDoubleNextButton = () => {
        if (currentPage + renderCount <= totalPage) {
            return onPageChange(currentPage + renderCount);
        }

        onPageChange(totalPage);
    };

    return (
        <ul className="flex w-[527px] items-center justify-center gap-3 text-[#B1B8BE] *:text-[15px]">
            <DoubleArrowLeftIcon onClick={onClickDoublePrevButton} className="size-[30px] cursor-pointer p-1 focus:bg-transparent focus:outline-none focus:ring-0" />
            <ChevronLeftIcon onClick={onClickPrevButton} className="size-[30px] cursor-pointer p-1 focus:bg-transparent focus:outline-none focus:ring-0" />
            <div className="flex items-center justify-center gap-[5px] *:size-7">
                {renderPage.map((num: number) => (
                    <li
                        key={num}
                        onClick={() => onPageChange(num)}
                        className={`${currentPage === num ? ' rounded-sm bg-[#256EF4] text-white' : 'text-[#B1B8BE]'} flex cursor-pointer items-center justify-center`}
                    >
                        {num}
                    </li>
                ))}
            </div>
            <ChevronRightIcon onClick={onClickNextButton} className="size-[30px] cursor-pointer p-1 focus:bg-transparent focus:outline-none focus:ring-0" />
            <DoubleArrowRightIcon onClick={onClickDoubleNextButton} className="size-[30px] cursor-pointer p-1 focus:bg-transparent focus:outline-none focus:ring-0" />
        </ul>
    );
}
