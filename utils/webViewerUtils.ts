declare const WebViewer: any;

export function initWebViewer(ref: HTMLDivElement, url: string, onClose: (open: boolean) => void) {
  return WebViewer({
    path: '/lib',
    licenseKey: process.env.NEXT_PUBLIC_PDF_EXPRESS_VIEWER_KEYS,
    initialDoc: url,
  }, ref).then((instance: any) => { 
    instance.UI.setLanguage('ko');
    instance.UI.disableElements([
      'downloadButton',
      'printButton',
      'saveButton',
      'toolbarGroup-Edit',
      'toolbarGroup-Insert',
      'toolbarGroup-Shapes',
      'menuButton',
    ]);
    instance.UI.openElements(['leftPanel', 'notesPanel']);
    instance.UI.setHeaderItems((header: any[]) => {
      header.push({
        type: 'actionButton',
        img: 'icon-header-full-screen',
        dataElement: 'fullscreenButton',
        title: '전체화면',
        onClick: () => {
          instance.UI.toggleFullScreen();
        }
      });
      
      header.push({
        type: 'actionButton',
        img: 'icon-close',
        onClick: () => onClose(false),
        dataElement: 'customCloseButton',
        title: '닫기'
      });
    });
    
    return instance;
  });
} 