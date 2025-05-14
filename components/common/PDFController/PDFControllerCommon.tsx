import React, { useState } from 'react';
import { PDFViewer_Download_Button } from '@/components/common/button/form';
import { PdfViewer } from '@/components/common/PDFViewer/PdfViewer';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { toast } from '@/hooks/use-toast';

interface PDFViewerDownloaderProps {
    fileName: string | null;
    fileId: number;
    type: string;
   
}

const PDFViewerCommon: React.FC<PDFViewerDownloaderProps> = ({ fileName, fileId, type }) => {
    if (!fileName) {
        return <span>-</span>; // 파일이 없을 경우 표시할 텍스트
    }
    const { getPDFViewerCommonFile, getDownloadCommonFile } = useApiAdvisorySystem();
    const [isOpenPDF, setIsOpenPDF] = useState(false);
    const [selectedPdfId, setSelectedPdfId] = useState<number>(0);

    const handleDownload = async (fileId: number) => {
        try {
            const response = await getDownloadCommonFile(type, fileId);

            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            console.log(response);
            if (!fileName) {
                toast({
                    title: 'Download Failed',
                    description: '파일 다운로드에 실패했습니다.',
                    variant: "destructive",
                });
                return;
            }
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName; // 다운로드할 파일 이름
            document.body.appendChild(a);
            a.click();
            a.remove();
        } catch (error) {
            console.log('다운로드 오류:', error);
        }
    };


    

    const handlePDFView = async (fileId: number) => {
        try {
            setIsOpenPDF(true);
            setSelectedPdfId(fileId);
        } catch (error) {
            console.log('PDF 보기 오류:', error);
        }
    };

    const onView = async (
        fileId: number, 
        progress: (progress: number) => void,
        signal?: AbortSignal
      ) => {
        return getPDFViewerCommonFile(type, fileId, progress, signal);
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
                    onClick={() => handleDownload(fileId)}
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

export default PDFViewerCommon;