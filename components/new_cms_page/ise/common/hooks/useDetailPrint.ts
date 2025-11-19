'use client';

import { useCallback, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { useReactToPrint } from 'react-to-print';

type DocumentTitleOption = string | (() => string | undefined);

interface UseDetailPrintOptions {
    /**
     * 출력 시 사용할 문서 제목 (브라우저 인쇄 대화상자 및 PDF 파일명 기본값)
     * 문자열 또는 함수를 전달할 수 있습니다.
     */
    documentTitle?: DocumentTitleOption;
    /**
     * 인쇄 전에 실행할 콜백
     */
    onBeforePrint?: () => void | Promise<void>;
    /**
     * 인쇄 완료 후 실행할 콜백
     */
    onAfterPrint?: () => void | Promise<void>;
}

const resolveDocumentTitle = (documentTitle?: DocumentTitleOption) => {
    if (!documentTitle) {
        return undefined;
    }

    if (typeof documentTitle === 'function') {
        try {
            return documentTitle() || undefined;
        } catch (error) {
            console.warn('[useDetailPrint] documentTitle 함수 실행 중 오류:', error);
            return undefined;
        }
    }

    return documentTitle;
};

export const useDetailPrint = <T extends HTMLElement>({
    documentTitle,
    onBeforePrint,
    onAfterPrint,
}: UseDetailPrintOptions = {}) => {
    const contentRef = useRef<T | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    const resolvedDocumentTitle = useMemo(() => resolveDocumentTitle(documentTitle), [documentTitle]);

    const normalizedOnBeforePrint = useMemo(() => {
        if (!onBeforePrint) return undefined;
        return async () => {
            await onBeforePrint();
        };
    }, [onBeforePrint]);

    const normalizedOnAfterPrint = useMemo(() => {
        if (!onAfterPrint) return undefined;
        return async () => {
            await onAfterPrint();
        };
    }, [onAfterPrint]);

    const reactToPrint = useReactToPrint({
        contentRef: contentRef as MutableRefObject<HTMLElement | null>,
        documentTitle: resolvedDocumentTitle,
        onBeforePrint: normalizedOnBeforePrint,
        onAfterPrint: normalizedOnAfterPrint,
    });

    const buildFileName = (baseName?: string) => {
        const fallback = `detail_${new Date().toISOString().split('T')[0]}`;
        const raw = baseName || fallback;
        const sanitized = raw.replace(/[\\/:*?"<>|]/g, '-');
        return sanitized.endsWith('.pdf') ? sanitized : `${sanitized}.pdf`;
    };

    const downloadAsPdf = useCallback(async () => {
        const target = contentRef.current;
        if (!target) {
            console.warn('[useDetailPrint] 인쇄 대상 DOM이 존재하지 않습니다.');
            return;
        }

        try {
            setIsProcessing(true);

            const [{ jsPDF }, html2canvasModule] = await Promise.all([
                import('jspdf'),
                import('html2canvas'),
            ]);

            const html2canvas = html2canvasModule.default ?? html2canvasModule;
            const doc = new jsPDF('p', 'mm', 'a4');
            const fileName = buildFileName(resolvedDocumentTitle);

            await doc.html(target, {
                html2canvas: {
                    scale: 2,
                    useCORS: true,
                    logging: false,
                    backgroundColor: '#ffffff',
                    windowWidth: target.scrollWidth,
                    scrollX: 0,
                    scrollY: -window.scrollY,
                },
                margin: [10, 10, 10, 10],
                autoPaging: 'text',
                callback: (instance) => {
                    instance.save(fileName);
                },
            });
        } catch (error) {
            console.error('[useDetailPrint] PDF 생성 중 오류가 발생했습니다.', error);
            alert('PDF 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
        } finally {
            setIsProcessing(false);
        }
    }, [resolvedDocumentTitle]);

    const fallbackPrint = useCallback(() => {
        const target = contentRef.current;
        if (!target) {
            console.warn('[useDetailPrint] 인쇄 대상 DOM이 존재하지 않습니다.');
            return;
        }

        try {
            const iframe = document.createElement('iframe');
            iframe.style.position = 'fixed';
            iframe.style.right = '0';
            iframe.style.bottom = '0';
            iframe.style.width = '0';
            iframe.style.height = '0';
            iframe.style.border = '0';
            iframe.style.visibility = 'hidden';
            document.body.appendChild(iframe);

            const iframeWindow = iframe.contentWindow;
            const iframeDoc = iframeWindow?.document;

            if (!iframeWindow || !iframeDoc) {
                console.warn('[useDetailPrint] iframe을 생성할 수 없어 기본 인쇄로 대체합니다.');
                window.print();
                document.body.removeChild(iframe);
                return;
            }

            iframeDoc.open();
            iframeDoc.write('<!DOCTYPE html><html><head><meta charSet="utf-8" />');

            const styles = Array.from(document.querySelectorAll('style, link[rel="stylesheet"]'));
            styles.forEach((styleEl) => {
                iframeDoc.write(styleEl.outerHTML);
            });

            iframeDoc.write('</head><body>');
            iframeDoc.write(target.outerHTML);
            iframeDoc.write('</body></html>');
            iframeDoc.close();

            iframeWindow.focus();
            iframeWindow.print();

            setTimeout(() => {
                iframeWindow.close();
                document.body.removeChild(iframe);
            }, 1000);
        } catch (error) {
            console.error('[useDetailPrint] 인쇄 실패:', error);
            window.print();
        }
    }, []);

    const handlePrint = useCallback(async () => {
        if (!contentRef.current) {
            console.warn('[useDetailPrint] 인쇄 대상 DOM이 존재하지 않습니다.');
            return;
        }

        try {
            if (!reactToPrint) {
                await downloadAsPdf();
                return;
            }

            await reactToPrint();
        } catch (error) {
            console.error('[useDetailPrint] PDF 출력 요청 실패:', error);
            await downloadAsPdf();
        }
    }, [downloadAsPdf, fallbackPrint, reactToPrint]);

    return {
        contentRef,
        handlePrint,
        isProcessing,
    };
};

export type UseDetailPrintReturn<T extends HTMLElement> = ReturnType<typeof useDetailPrint<T>>;



