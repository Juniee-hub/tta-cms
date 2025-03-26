'use client'
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/icons";
import { Loading } from "../ui/loading";
import { ResizableDraggableDialog, ResizableDraggableDialogContent, ResizableDraggableDialogTitle } from "../ui/ResizableDraggableDialog";

declare const WebViewer: any; // 더 구체적인 타입을 사용할 수도 있습니다

interface URLPdfViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  url?: string;
}

export function URLPdfViewer({ open, onOpenChange, url }: URLPdfViewerProps) {
  const [error, setError] = useState<string | null>(null);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const webViewerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    console.log(url);
    if (!url) return;
    
    setIsLoading(true);
    fetch(url)
      .then(response => response.blob())
      .then(blob => {
        const pdfBlob = new Blob([blob], { type: 'application/pdf' }); 
        const blobUrl = URL.createObjectURL(pdfBlob);
        console.log(blobUrl);
        setPdfUrl(blobUrl);
      })
      .catch(() => setError('PDF를 불러올 수 없습니다.'))
      .finally(() => setIsLoading(false));

    
  }, [url]);

  useEffect(() => {
    if(webViewerRef.current){
      WebViewer({
        path: '/lib', // path to the PDF.js Express'lib' folder on your server
        licenseKey: 'DgwZr9ZFIbZYD2EnvV6e',
        initialDoc: pdfUrl,
      }, webViewerRef.current).then((instance: any) => {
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
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  return (
    <ResizableDraggableDialog
      open={open}
      onOpenChange={(open) => {
        if (!open) {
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
          {error ? (
            <div className="flex flex-col items-center justify-center h-full p-4">
              <div className="text-red-500 mb-2">
                <Icon icon="error" className="w-8 h-8" />
              </div>
              <div className="text-center text-red-600">{error}</div>
            </div>
          ) : isLoading ? (
            <div className="flex flex-col items-center justify-center h-full gap-4">
              <Loading />
            </div>
          ) : pdfUrl ? (
            <div ref={webViewerRef} className="h-full w-full "/>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div>URL이 제공되지 않았습니다.</div>
            </div>
          )}
        </div>
      </ResizableDraggableDialogContent>
    </ResizableDraggableDialog>
  );
} 