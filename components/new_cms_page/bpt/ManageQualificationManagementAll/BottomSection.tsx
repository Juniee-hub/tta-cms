'use client';

import Pagination from '@/components/new_cms/common/Pagination';
import { Empty } from 'antd';
import _ from 'lodash';

interface Props {
    totalCount: number;
    currentPage: number;
    onPageChange: (page: number) => void;
    renderCount: number;
    isShow: boolean;
    type?: string;
    onClick?: () => void;
}

const BottomSection = ({ totalCount, currentPage, onPageChange, renderCount, isShow = false, type, onClick }: Props) => {
    let btnName: string;
    switch (type) {
        case 'DEFERRED':
            btnName = '투표권 상실 처리';
            break;
        case 'NO_VOTING_RIGHT':
            btnName = '자격정지 처리';
            break;
        case 'SUSPENDED':
            btnName = '제명 처리';
            break;
        default:
            btnName = '';
    }
    return (
        <>
            <section className="mt-[34px] flex items-center justify-center self-stretch">
                {isShow && <Pagination totalPage={totalCount} currentPage={currentPage} onPageChange={onPageChange} renderCount={renderCount} />}
                {!isShow && <Empty />}
            </section>

            {!_.isEmpty(btnName) && (
                <section className="mt-[34px] flex items-center justify-end self-stretch">
                    <button
                        type="button"
                        className="flex h-11 w-[140px] items-center justify-center gap-[6px] rounded-[5px] bg-[#052561] text-[15px] font-bold text-white focus:outline-none focus:ring-0"
                        onClick={onClick}
                    >
                        {btnName}
                    </button>
                </section>
            )}
        </>
    );
};

export default BottomSection;
