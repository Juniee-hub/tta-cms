'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import Button from '@/components/ui/new-cms/Button';
import { useIseCmsCommonApi, CMSFileInfo } from '@/components/new_cms_page/ise/common/api';

interface Props {
    fileId?: number;
    groupId?: number;
    label?: string;
    type?: 'board' | 'common' | 'boardZip' | 'commonZip';
    boardId?: string;
    className?: string;
    files?: CMSFileInfo[]; // 미리 받아온 파일 목록
}

/**
 * ISE CMS 파일 다운로드 버튼
 * 
 * fileId만 제공하면 내부적으로 파일 목록을 조회하고,
 * files를 제공하면 바로 다운로드 버튼을 표시합니다.
 */
const FileDownloadButton = ({
    fileId,
    groupId,
    label,
    type = 'common',
    boardId,
    className,
    files: externalFiles,
}: Props) => {
    const { getCMSFileList, downCMSFile } = useIseCmsCommonApi();
    const [files, setFiles] = useState<CMSFileInfo[]>(externalFiles || []);
    const [isLoading, setIsLoading] = useState(false);
    const [isDownloading, setIsDownloading] = useState<number | null>(null);

    // 컴포넌트 마운트 시 파일 목록 조회 (fileId가 있고 externalFiles가 없을 때)
    React.useEffect(() => {
        if (fileId && !externalFiles) {
            loadFileList();
        }
    }, [fileId, externalFiles]);

    const loadFileList = async () => {
        if (!fileId) return;

        setIsLoading(true);
        try {
            const fileList = await getCMSFileList({ fileId: fileId.toString() });
            setFiles(fileList);
        } catch (error) {
            console.error('파일 목록 조회 실패:', error);
            setFiles([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = async (file: CMSFileInfo) => {
        setIsDownloading(file.fileId);
        try {
            const { blob, filename } = await downCMSFile({
                fileId: file.fileId.toString(),
                groupId: file.groupId.toString(),
                type,
                ...(type === 'boardZip' && boardId ? { boardId } : {}),
            });

            // 파일 다운로드
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename || file.originalName || 'download';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error('파일 다운로드 실패:', error);
            alert('파일 다운로드에 실패했습니다.');
        } finally {
            setIsDownloading(null);
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">파일 정보 로딩 중...</span>
            </div>
        );
    }

    if (!files || files.length === 0) {
        return (
            <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">첨부파일 없음</span>
            </div>
        );
    }

    return (
        <div className="flex flex-wrap gap-3">
            {label && <span className="place-content-center text-[15px] font-medium">{label}</span>}
            {files.map((file) => (
                <Button
                    key={file.fileId}
                    width="w-fit"
                    variant="fileDownloadBlue"
                    fontWeight="bold"
                    className={`${className} cursor-pointer px-4 max-w-full`}
                    leftIcon={<Image src="/cms/assets/newIcon/file.svg" alt="file icon" width={20} height={20} className="text-[#1E2124] flex-shrink-0" />}
                    onClick={() => handleDownload(file)}
                    disabled={isDownloading === file.fileId}
                >
                    <div className="flex items-center gap-2 min-w-0">
                        <span className="truncate">{file.originalName}</span>
                        <Image
                            src="/cms/assets/newIcon/download.svg"
                            alt="download icon"
                            width={12}
                            height={13.5}
                            className="ml-2 flex-shrink-0"
                        />
                        {isDownloading === file.fileId && <span className="text-xs">(다운로드 중...)</span>}
                    </div>
                </Button>
            ))}
        </div>
    );
};

export default FileDownloadButton;

