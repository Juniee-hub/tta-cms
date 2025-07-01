'use client';

import { useEffect, useRef, useState } from "react";
import {
  ResizableDraggableDialog,
  ResizableDraggableDialogContent,
  ResizableDraggableDialogTitle,
} from "@/components/ui/ResizableDraggableDialog";
import IconFullscreen from "@/components/icon/icon-fullscreen";
import { CircleXIcon, XIcon } from "lucide-react";

interface HtmlPackageViewerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  htmlDirPath?: string;
  title?: string;
}

export function HtmlPackageViewer({
  open,
  onOpenChange,
  htmlDirPath,
  title='HTML 패키지 뷰어',
}: HtmlPackageViewerProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [fullScreen, setFullScreen] = useState(false);

  const handleFullScreen = () => {
    if(!iframeRef.current) return;
    if (!document.fullscreenElement) {
      // Apply fullscreen styles before entering fullscreen
      iframeRef.current.classList.add('fullscreen-modal');
      // iframeRef.current.style.width = '100vw';
      // iframeRef.current.style.height = '100vh';
      // iframeRef.current.style.overflow = 'auto';
      
      iframeRef.current.requestFullscreen().catch(err => {
          console.log(`Error attempting to enable fullscreen: ${err.message}`);
          // Remove styles if fullscreen fails
          if(iframeRef.current){
            iframeRef.current.classList.remove('fullscreen-modal');
            iframeRef.current.style.width = '';
            iframeRef.current.style.height = '';
            iframeRef.current.style.overflow = '';
          }
      });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }

    setFullScreen(!fullScreen);


  }

  useEffect(() => {
    if (open && htmlDirPath) {
      setIsLoading(true);
      setError(null);
      
      // Reset loading state after a brief delay to allow iframe to load
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [open, htmlDirPath]);

  return (
    <>
      {open && (
        <ResizableDraggableDialog
          open={open}
          onOpenChange={(open) => {
            if (!open) {
              setError(null);
            }
            onOpenChange(open);
          }}
          key={open ? "open" : "close"}
        >
          <ResizableDraggableDialogContent
            className="p-0 gap-0 flex flex-col"
            initialWidth="70vw"
            initialHeight="80vh"
            minWidth="300px"
            minHeight="300px"
          >
            <ResizableDraggableDialogTitle className="flex items-center text-blue-400 text-xl font-semibold p-2">
              <div className="flex-1">
                {title}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleFullScreen}
                  className="text-black hover:text-gray-300 ml-auto"
                  aria-label="Full Screen"
                >
                  <IconFullscreen />
                </button>
                <button
                  onClick={() => onOpenChange(false)}
                  className="text-black hover:text-gray-300 ml-auto"
                  aria-label="Close"
                >
                  <XIcon />
                </button>
              </div>
            </ResizableDraggableDialogTitle>
            <div className="overflow-auto h-[calc(100%-40px)] w-full">
              {error ? (
                <div className="flex flex-col items-center justify-center h-full p-4">
                  <div className="text-red-500 mb-2">
                    <CircleXIcon className="w-8 h-8" />
                  </div>
                  <div className="text-center text-red-600">{error}</div>
                  <button
                    onClick={() => setError(null)}
                    className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    다시 시도
                  </button>
                </div>
              ) : isLoading ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <div className="text-sm text-gray-500">
                    HTML 패키지 로딩 중...
                  </div>
                </div>
              ) : htmlDirPath ? (
                <iframe
                  ref={iframeRef}
                  src={`${htmlDirPath}/index.html`}
                  className="w-full h-full border-0"
                  sandbox="allow-same-origin allow-scripts"
                  onError={() => setError('HTML 패키지를 로드하는 중 오류가 발생했습니다.')}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full">
                  <div>HTML 경로가 제공되지 않았습니다.</div>
                </div>
              )}
            </div>
          </ResizableDraggableDialogContent>
        </ResizableDraggableDialog>
      )}
    </>
  );
} 