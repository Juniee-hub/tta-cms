'use client';

import Image from 'next/image';
import Button from '@/components/ui/new-cms/Button';
import { BoardFile, CMSFile } from '../api/board';
import { downloadBoardFile } from '../api/board';
import { useIseCmsCommonApi } from '@/components/new_cms_page/ise/common/api';
import { useState } from 'react';

interface Props {
    files: BoardFile[] | CMSFile[];
    boardId?: string | number;
    downloadType?: 'board' | 'common';  // 다운로드 타입 (기본: board)
}

/**
 * 게시판/공통 파일 다운로드 컴포넌트
 * 
 * 게시판 또는 공통 파일의 첨부파일을 표시하고 다운로드 기능을 제공합니다.
 */
const BoardFileDownload = ({ files, boardId, downloadType = 'board' }: Props) => {
    const [downloadingFileId, setDownloadingFileId] = useState<number | null>(null);
    const { downCMSFile } = useIseCmsCommonApi();

    const handleDownload = async (file: BoardFile | CMSFile) => {
        setDownloadingFileId(file.fileId);
        try {
            let blob: Blob;

            if (downloadType === 'common') {
                // 공통 파일 다운로드 (공통 API 사용)
                const result = await downCMSFile({
                    fileId: file.fileId.toString(),
                    type: 'common',
                });
                blob = result.blob;
            } else {
                // 게시판 파일 다운로드
                const boardFile = file as BoardFile;
                blob = await downloadBoardFile({
                    fileId: boardFile.fileId.toString(),
                    groupId: boardFile.groupId?.toString() || '',
                    type: 'board',
                    boardId: boardId?.toString() || '',
                });
            }

            // 파일 다운로드
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = file.fileName || 'download';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('파일 다운로드 실패:', error);
            alert('파일 다운로드에 실패했습니다.');
        } finally {
            setDownloadingFileId(null);
        }
    };

    if (!files || files.length === 0) {
        return <span className="text-sm text-gray-500">첨부파일 없음</span>;
    }

    return (
        <div className="flex flex-col gap-2 w-full">
            {files.map((file) => (
                <div
                    key={file.fileId}
                    className="flex items-center gap-2 px-4 py-2 border border-[#D4D4D4] rounded bg-white hover:bg-gray-50 cursor-pointer min-w-0"
                    onClick={() => handleDownload(file)}
                >
                    <Image 
                        src="/cms/assets/newIcon/file.svg" 
                        alt="file icon" 
                        width={20} 
                        height={20} 
                        className="flex-shrink-0" 
                    />
                    <span className="flex-1 truncate text-sm text-[#1E2124]">
                        {file.fileName}
                    </span>
                    {downloadingFileId === file.fileId ? (
                        <span className="text-xs text-gray-500 flex-shrink-0">(다운로드 중...)</span>
                    ) : (
                        <Image
                            src="/cms/assets/newIcon/download.svg"
                            alt="download icon"
                            width={12}
                            height={13.5}
                            className="flex-shrink-0"
                        />
                    )}
                </div>
            ))}
        </div>
    );
};

export default BoardFileDownload;

