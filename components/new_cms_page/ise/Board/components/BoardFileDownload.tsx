'use client';

import Image from 'next/image';
import Button from '@/components/ui/new-cms/Button';
import { BoardFile } from '../api/board';
import { downloadBoardFile } from '../api/board';
import { useState } from 'react';

interface Props {
    files: BoardFile[];
    boardId: string | number;
}

/**
 * 게시판 파일 다운로드 컴포넌트
 * 
 * 게시판의 첨부파일을 표시하고 다운로드 기능을 제공합니다.
 */
const BoardFileDownload = ({ files, boardId }: Props) => {
    const [downloadingFileId, setDownloadingFileId] = useState<number | null>(null);

    const handleDownload = async (file: BoardFile) => {
        setDownloadingFileId(file.fileId);
        try {
            const blob = await downloadBoardFile({
                fileId: file.fileId.toString(),
                groupId: file.groupId?.toString() || '',
                type: 'board',
                boardId: boardId.toString(),
            });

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
        <div className="flex flex-wrap gap-3">
            {files.map((file) => (
                <Button
                    key={file.fileId}
                    width="w-fit"
                    variant="fileDownloadBlue"
                    fontWeight="bold"
                    className="cursor-pointer px-4 max-w-full"
                    leftIcon={<Image src="/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
                    onClick={() => handleDownload(file)}
                    disabled={downloadingFileId === file.fileId}
                >
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="truncate">{file.fileName}</span>
                        <Image
                            src="/assets/newIcon/download.svg"
                            alt="download icon"
                            width={12}
                            height={13.5}
                            className="ml-2 flex-shrink-0"
                        />
                        {downloadingFileId === file.fileId && <span className="text-xs">(다운로드 중...)</span>}
                    </div>
                </Button>
            ))}
        </div>
    );
};

export default BoardFileDownload;

