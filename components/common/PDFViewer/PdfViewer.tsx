'use client'
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/icons";
import useBreakpoint from "@/hooks/useBreakpoint";
import { useApiPortals } from "@/services/portals";
import { HtmlViewer } from "../ui/HtmlViewer";
import { ResizableDraggableDialog, ResizableDraggableDialogContent, ResizableDraggableDialogTitle } from "../ui/ResizableDraggableDialog";

declare const WebViewer: any; // 더 구체적인 타입을 사용할 수도 있습니다


interface PdfViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fileId?: string;
  isHTML?: boolean;
}


export function PdfViewer({ open, onOpenChange, fileId, isHTML }: PdfViewerProps) {
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const { viewPublicationFile , viewPublicationFileHTML } = useApiPortals();
  const [htmlContent, setHtmlContent] = useState<string>("");
  const webViewerRef = useRef<HTMLDivElement>(null);

  const handlePdfLoad = async () => {
    if (!fileId) return;

    try {
      setIsLoading(true);
      setDownloadProgress(0);
      setError(null);

      const response = await viewPublicationFile(Number(fileId), (progress) => {
        setDownloadProgress(progress);
      });
      const blob = response.blob;
      
      if (!blob) {
        throw new Error('파일을 불러올 수 없습니다.');
      }

      const blobUrl = URL.createObjectURL(blob);
      setPdfBlobUrl(blobUrl);
    } catch (error) {
      console.error('Error fetching PDF:', error);
      setError(error instanceof Error ? error.message : '파일을 불러오는 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (open && fileId) {
      if(pdfBlobUrl){
        URL.revokeObjectURL(pdfBlobUrl);
        setPdfBlobUrl("");
      }
      if(htmlContent){
        setHtmlContent("");
      }
      if(isHTML){
        viewPublicationFileHTML(Number(fileId)).then(async (data) => {
          try {
            // Blob을 텍스트로 변환
            const text = await data.blob.text();
            // HTML 문자열을 파싱하여 텍스트만 추출   
            setHtmlContent(text);
          } catch (error) {
            console.error('Error extracting text:', error);
            setError('텍스트 추출 중 오류가 발생했습니다.');
          }
        });
      }else{
        handlePdfLoad();
      }
    }
  }, [open, fileId, isHTML]);

  useEffect(() => {
    if(webViewerRef.current){
      WebViewer({
        path: '/lib', // path to the PDF.js Express'lib' folder on your server
        licenseKey: 'DgwZr9ZFIbZYD2EnvV6e',
        initialDoc: pdfBlobUrl,
        // initialDoc: '/path/to/my/file.pdf',  // You can also use documents on your server
      }, webViewerRef.current).then((instance: any) => {
        // Hide specific buttons or elements from the toolbar
        instance.UI.disableElements([
          'downloadButton',
          'printButton',
          'saveButton',
          'ribbons',
          'toolbarGroup-Edit',
          'toolbarGroup-Insert',
          'toolbarGroup-Shapes'
        ]);
      });
    }
    return () => {
      if (pdfBlobUrl) {
        URL.revokeObjectURL(pdfBlobUrl);
      }
    };
  }, [pdfBlobUrl]);

  if(isHTML){
    return <HtmlViewer open={open} onOpenChange={onOpenChange} htmlContent={htmlContent} />
  }

  return (
    <ResizableDraggableDialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
          if (pdfBlobUrl) {
            URL.revokeObjectURL(pdfBlobUrl);
            setPdfBlobUrl("");
          }
          setError(null);
        }
        onOpenChange(open);
      }}
    >
      <ResizableDraggableDialogContent 
       className={`p-0 gap-0 flex flex-col`}
       initialWidth={"50vw"}
       initialHeight="80vh"
      >
        <ResizableDraggableDialogTitle className="flex items-center text-blue-400 text-xl font-semibold p-2">
          <button
            onClick={() => onOpenChange(false)}
            className="text-black hover:text-gray-300 ml-auto"
            aria-label="Close"
          >
            <Icon icon="close" />
          </button>
        </ResizableDraggableDialogTitle>
        <div className="overflow-auto h-[90vh] w-full">
          {
            isHTML && (
              <div className="h-full w-full bg-white">
                <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
              </div>
            )
          }
          {error ? (
            <div className="flex flex-col items-center justify-center h-full p-4">
              <div className="text-red-500 mb-2">
                <Icon icon="error" className="w-8 h-8" />
              </div>
              <div className="text-center text-red-600">{error}</div>
              <button
                onClick={() => handlePdfLoad()}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                다시 시도
              </button>
            </div>
          ) : 
          isHTML?null:
          pdfBlobUrl ? (
            <div ref={webViewerRef} className="h-full w-full "/>
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              {isLoading ? (
                <>
                  <div className="w-[300px] h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 transition-all duration-300 ease-in-out"
                      style={{ width: `${downloadProgress}%` }}
                    />
                  </div>
                  <div className="text-sm text-gray-500">
                    다운로드 중... {downloadProgress}%
                  </div>
                </>
              ) : (
                <div>PDF를 불러오는 중...</div>
              )}
            </div>
          )}
        </div>
      </ResizableDraggableDialogContent>
    </ResizableDraggableDialog>
  );
}
