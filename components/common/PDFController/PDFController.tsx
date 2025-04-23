import React, { useState } from 'react';
import { PDFViewer_Download_Button } from '@/components/common/button/form';
import { PdfViewer } from '@/components/common/PDFViewer/PdfViewer';

interface PDFViewerDownloaderProps {
    fileName: string | null;
    fileId: number;
    onView?: (
        fileId: number, 
        progress: (progress: number) => void,
        signal?: AbortSignal
      ) => Promise<{ data: Blob, headers: Headers, filename: string }>;
    onDownload: (fileId: number) => void;
}

const PDFViewerDownloader: React.FC<PDFViewerDownloaderProps> = ({ fileName, fileId, onView, onDownload }) => {
    if (!fileName) {
        return <span>-</span>; // 파일이 없을 경우 표시할 텍스트
    }
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [selectedPdfId, setSelectedPdfId] = useState<number>(0);
    const handlePDFView = async (fileId: number) => {
        try {
            setIsOpenPDF(true);
            setSelectedPdfId(fileId);
        } catch (error) {
            console.log('PDF 보기 오류:', error);
        }
    };


    return (
        <>
            <div className="flex items-center gap-6">
                <span>{fileName}</span>
                {fileName.toLowerCase().endsWith('.pdf') && (
                    <PDFViewer_Download_Button
                        onClick={() => handlePDFView(fileId)}
                        type='viewer'
                    />
                )}
                <PDFViewer_Download_Button
                    onClick={() => onDownload(fileId)}
                    type='download'
                />
            </div>
           
            <PdfViewer
                open={isOpenPDF}
                onOpenChange={setIsOpenPDF}
                fileId={selectedPdfId}
                API_Function={onView}
            />
        </>
    );
};

export default PDFViewerDownloader;