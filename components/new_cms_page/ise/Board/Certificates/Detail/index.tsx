'use client';

import { useParams } from 'next/navigation';
import FormField from '@/components/new_cms/common/form/FormField';
import Title from '@/components/ui/new-cms/Title';
import BottomSection from './BottomSection';
import NewCmsIconSecret from '@/components/icon/new_cms/icon-secret';
import BoardFileDownload from '../../components/BoardFileDownload';
import { useGetBoardDetail } from '../../hooks/useBoardQueries';

const BoardCertificatesDetail = () => {
    const params = useParams();
    const boardId = params?.id as string;
    
    // 게시글 상세 정보 조회
    const { data, isLoading, error } = useGetBoardDetail(
        { boardId },
        !!boardId
    );

    const boardDetail = data?.result;

    if (isLoading) {
        return (
            <>
                <Title>증명서 발급 관리</Title>
                <div className="py-10 text-center text-[15px] text-[#6D7882]">
                    데이터를 불러오는 중...
                </div>
            </>
        );
    }

    if (error || !boardDetail) {
        return (
            <>
                <Title>증명서 발급 관리</Title>
                <div className="py-10 text-center text-[15px] text-[#D65C66]">
                    오류가 발생했습니다.
                </div>
            </>
        );
    }

    return (
        <>
            <Title>증명서 발급 관리</Title>

            <section className="mt-4 flex flex-col border-t border-[#052561] text-[15px]">
                <FormField labelColor="bg-[#ECF2FE]" label="제목">
                    {boardDetail.title}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성자">
                    {boardDetail.creator}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="이메일">
                    {boardDetail.email || '-'}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="작성일">
                    {new Date(boardDetail.createdDate).toLocaleString('ko-KR')}
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="비밀 게시글">
                    <p>
                        {boardDetail.secretFlag === 'Y' ? (
                            <span className="flex items-center gap-2">
                                <NewCmsIconSecret className="relative bottom-[2px]" /> 비밀 게시글
                            </span>
                        ) : (
                            '공개 게시글'
                        )}
                    </p>
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="조회수">
                    {boardDetail.viewCount}회
                </FormField>
                <FormField labelColor="bg-[#ECF2FE]" label="내용" className="min-h-[100px]">
                    <div className="whitespace-pre-wrap">{boardDetail.content}</div>
                </FormField>
                {boardDetail.files && boardDetail.files.length > 0 && (
                    <FormField labelColor="bg-[#ECF2FE]" label="첨부파일">
                        <BoardFileDownload files={boardDetail.files} boardId={boardId} />
                    </FormField>
                )}
                <FormField labelColor="bg-[#ECF2FE]" label="상태">
                    {boardDetail.processStatus === 17 ? '발급완료' : '미완료'}
                </FormField>
            </section>
            <BottomSection 
                adminName={boardDetail.updater} 
                boardId={boardId}
                existingAnswer={boardDetail.answerInfo?.answer}
            />
        </>
    );
};

export default BoardCertificatesDetail;
