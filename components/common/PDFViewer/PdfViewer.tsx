import { useEffect, useRef, useState } from "react";
import { 
  ResizableDraggableDialog, 
  ResizableDraggableDialogContent, 
  ResizableDraggableDialogTitle 
} from "@/components/ui/ResizableDraggableDialog";
import IconX from "@/components/icon/icon-x";

declare const WebViewer: any; // 더 구체적인 타입을 사용할 수도 있습니다

interface PdfViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fileId?: number;
  API_Function?: (
    fileId: number, 
    progress: (progress: number) => void,
    signal?: AbortSignal
  ) => Promise<{ data: Blob, headers: Headers, filename: string }>;
}

export function PdfViewer({
  open,
  onOpenChange,
  fileId,
  API_Function,
}: PdfViewerProps) {
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const webViewerRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const handlePdfLoad = async () => {
    if (!fileId || !API_Function) return;

    try {
      setIsLoading(true);
      setDownloadProgress(0);
      setError(null);

      abortControllerRef.current = new AbortController();

      const response = await API_Function(fileId, (progress) => {
        setDownloadProgress(progress);
      }, abortControllerRef.current.signal);

      if (abortControllerRef.current.signal.aborted) {
        return;
      }

      const blob = response.data;

      if (!blob) {
        throw new Error("파일을 불러올 수 없습니다.");
      }

      const blobUrl = URL.createObjectURL(blob);
      setPdfBlobUrl(blobUrl);

     

    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      console.error("Error fetching PDF:", error);
      setError(
        error instanceof Error
          ? error.message
          : "파일을 불러오는 중 오류가 발생했습니다."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (open && fileId) {
      if (pdfBlobUrl) {
        URL.revokeObjectURL(pdfBlobUrl);
        setPdfBlobUrl("");
      }
      handlePdfLoad();
    }
  }, [open, fileId]);

  useEffect(() => {
    if(webViewerRef.current){
      WebViewer({
        path: '/lib', // path to the PDF.js Express'lib' folder on your server
        licenseKey: `${process.env.NEXT_PUBLIC_PDF_EXPRESS_VIEWER_KEYS}`,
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

  return (
    <ResizableDraggableDialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
          if (abortControllerRef.current) {
            abortControllerRef.current.abort();
            abortControllerRef.current = null;
          }
          if (pdfBlobUrl) {
            URL.revokeObjectURL(pdfBlobUrl);
            setPdfBlobUrl("");
          }
          setError(null);
          setIsLoading(false);
          setDownloadProgress(0);
        }
        onOpenChange(open);
      }}
      key={open+'resizable-dialog'}
    >
      <ResizableDraggableDialogContent
        className={`p-0 gap-0 flex flex-col`}
        initialWidth={"50vw"}
        initialHeight="80vh"
      >
        <ResizableDraggableDialogTitle className="flex items-center text-blue-400 text-xl font-semibold p-padding/6 h-[50px] ">
          <button
            onClick={() => {
              onOpenChange(false);
              if (abortControllerRef.current) {
                abortControllerRef.current.abort();
                abortControllerRef.current = null;
              }
            }}
            className="text-black hover:text-gray-300 ml-auto"
            aria-label="Close"
          >
            <IconX />
          </button>
        </ResizableDraggableDialogTitle>
        <div className="overflow-auto w-full flex-1">
          {error ? (
            <div className="flex flex-col items-center justify-center h-full p-4">
              <div className="text-red-500 mb-2">
                <IconX className="w-8 h-8" />
              </div>
              <div className="text-center text-red-600">{error}</div>
              <button
                onClick={() => handlePdfLoad()}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                다시 시도
              </button>
            </div>
          ) : pdfBlobUrl ? (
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
