import { useEffect, useState } from 'react';

export interface DownloadStatus {
    id: number;
    detailId: number;
    fileName: string;
    progress: number;
    status: 'waiting' | 'downloading' | 'completed' | 'error' | 'cancelled';
    controller?: AbortController;
}

interface DownloadControllerProps {
    onDownloadComplete?: () => void;
}

export const useDownloadController = ({ onDownloadComplete }: DownloadControllerProps = {}) => {
    const [downloads, setDownloads] = useState<DownloadStatus[]>([]);
    const [isDownloadManagerOpen, setIsDownloadManagerOpen] = useState(false);

    const addDownload = (detailId: number, fileName: string) => {
        const controller = new AbortController();
        const downloadId = Date.now();
        
        setDownloads(prev => [...prev, {
            id: downloadId,
            detailId,
            fileName,
            progress: 0,
            status: 'downloading',
            controller
        }]);

        // 다운로드 추가 시 창을 열도록 설정
        setIsDownloadManagerOpen(true);

        return { downloadId, controller };
    };

    const updateDownloadProgress = (downloadId: number, progress: number) => {
        setDownloads(prev => prev.map(download => 
            download.id === downloadId 
                ? { ...download, progress }
                : download
        ));
    };

    const completeDownload = (downloadId: number) => {
        setDownloads(prev => prev.map(download => 
            download.id === downloadId 
                ? { ...download, status: 'completed', progress: 100 }
                : download
        ));
    };

    const cancelDownload = (downloadId: number) => {
        setDownloads(prev => prev.map(download => {
            if (download.id === downloadId) {
                download.controller?.abort();
                return { ...download, status: 'cancelled' };
            }
            return download;
        }));
    };

    const setDownloadError = (downloadId: number) => {
        setDownloads(prev => prev.map(download => 
            download.id === downloadId 
                ? { ...download, status: 'error' }
                : download
        ));
    };

    const removeDownload = (downloadId: number) => {
        setDownloads(prev => prev.filter(d => d.id !== downloadId));
    };

    const clearCompletedDownloads = () => {
        setDownloads(prev => prev.filter(d => 
            d.status !== 'completed' && d.status !== 'cancelled' && d.status !== 'error'
        ));
    };

    return {
        downloads,
        isDownloadManagerOpen,
        setIsDownloadManagerOpen,
        addDownload,
        updateDownloadProgress,
        completeDownload,
        cancelDownload,
        setDownloadError,
        removeDownload,
        clearCompletedDownloads,
    };
};

interface DownloadManagerProps {
    downloads: DownloadStatus[];
    isOpen: boolean;
    onToggle: () => void;
    onCancel: (downloadId: number) => void;
    onRemove: (downloadId: number) => void;
    onClearCompleted: () => void;
}

export const DownloadManager: React.FC<DownloadManagerProps> = ({
    downloads,
    isOpen,
    onToggle,
    onCancel,
    onRemove,
    onClearCompleted,
}) => {
    if (downloads.length === 0) return null;

    return (
        <div className={`fixed bottom-4 right-4 z-50 w-96 rounded-lg bg-white shadow-xl transition-all duration-300 dark:bg-gray-800 ${
            isOpen 
                ? 'translate-y-0 opacity-100' 
                : 'translate-y-[calc(100%-2.5rem)] opacity-90 hover:opacity-100'
        }`}>
            {/* 헤더 */}
            <div 
                className="flex cursor-pointer items-center justify-between rounded-t-lg bg-gray-100 p-2 dark:bg-gray-700"
                onClick={onToggle}
            >
                <div className="flex items-center gap-2">
                    <span className="font-semibold">다운로드 관리자</span>
                    <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs text-white">
                        {downloads.length}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    {downloads.some(d => d.status === 'completed' || d.status === 'cancelled' || d.status === 'error') && (
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onClearCompleted();
                            }}
                            className="text-xs text-gray-500 hover:text-gray-700"
                        >
                            완료항목 정리
                        </button>
                    )}
                    <span className="transform transition-transform duration-300">
                        {isOpen ? '▼' : '▲'}
                    </span>
                </div>
            </div>

            {/* 다운로드 목록 */}
            <div className={`max-h-96 overflow-y-auto transition-all duration-300 ${
                isOpen ? 'p-4' : 'h-0 p-0'
            }`}>
                <div className="flex flex-col gap-4">
                    {downloads.map((download) => (
                        <div key={download.id} className="rounded-lg border p-3">
                            <div className="mb-2 flex items-center justify-between">
                                <span className="truncate text-sm">
                                    {download.fileName}
                                </span>
                                <div className="flex items-center gap-2">
                                    {download.status === 'downloading' && (
                                        <button 
                                            onClick={() => onCancel(download.id)}
                                            className="text-xs text-red-500 hover:text-red-700"
                                        >
                                            취소
                                        </button>
                                    )}
                                    {(download.status === 'completed' || download.status === 'cancelled' || download.status === 'error') && (
                                        <button 
                                            onClick={() => onRemove(download.id)}
                                            className="text-xs text-gray-500 hover:text-gray-700"
                                        >
                                            삭제
                                        </button>
                                    )}
                                </div>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                                <div 
                                    className={`h-full transition-all duration-300 ${
                                        download.status === 'error' 
                                            ? 'bg-red-500' 
                                            : download.status === 'completed'
                                                ? 'bg-green-500'
                                                : download.status === 'cancelled'
                                                    ? 'bg-gray-500'
                                                    : 'bg-blue-500'
                                    }`}
                                    style={{ width: `${download.progress}%` }}
                                />
                            </div>
                            <div className="mt-1 flex justify-between text-xs text-gray-500">
                                <span>
                                    {download.status === 'error' 
                                        ? '다운로드 실패' 
                                        : download.status === 'completed'
                                            ? '다운로드 완료'
                                            : download.status === 'cancelled'
                                                ? '다운로드 취소됨'
                                                : `${download.progress}%`}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
