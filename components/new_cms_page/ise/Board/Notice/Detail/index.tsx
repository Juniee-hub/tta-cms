'use client';

import { useParams, usePathname } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import FormSection from './FormSection';
import BottomSection from './BottomSection';
import { useGetBoardDetail } from '../../hooks/useBoardQueries';

const BoardNoticeDetail = () => {
    const params = useParams();
    const pathname = usePathname();
    const boardId = params?.id as string;

    // /create 경로인지 확인하여 생성 모드 판별
    const isCreateMode = pathname?.includes('/create') || false;

    // 게시글 상세 정보 조회 (생성 모드가 아닐 때만)
    const { data, isLoading, error } = useGetBoardDetail(
        { boardId },
        !!boardId && !isCreateMode // boardId가 있고 생성 모드가 아닐 때만 실행
    );

    const boardDetail = data?.result;

    if (isCreateMode) {
        // 생성 모드
        return (
            <section>
                <Title>공지사항 관리</Title>
                <FormSection isCreateMode={true} />
                <BottomSection isCreateMode={true} />
            </section>
        );
    }

    // 상세/수정 모드
    return (
        <section>
            <Title>공지사항 관리</Title>
            {isLoading ? (
                <div className="py-10 text-center text-[15px] text-[#6D7882]">
                    데이터를 불러오는 중...
                </div>
            ) : error ? (
                <div className="py-10 text-center text-[15px] text-[#D65C66]">
                    오류가 발생했습니다.
                </div>
            ) : (
                <>
                    <FormSection boardDetail={boardDetail} isCreateMode={false} />
                    <BottomSection isCreateMode={false} />
                </>
            )}
        </section>
    );
};

export default BoardNoticeDetail;
