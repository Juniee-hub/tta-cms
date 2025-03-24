interface IconSelectorProps {
    filename?: string | null;
    className?: string;
    height?: string | number;
    width?: string | number;
}

const iconMap = (src: string, alt: string, className: string, height: string | number, width: string | number) => {
    return <img src={src} alt={alt} className={className} height={height} width={width} />;
}

export const IconSelector = ({ filename, className = '!mx-auto', height = 25, width = 25 }: IconSelectorProps) => {
    let extension = '';
    if (filename) {
        extension = filename.split('.').pop()?.toLowerCase() || 'default';
    } else {
        extension = 'default';
    }
    
    switch (extension) {
        // 문서 파일
        case 'pdf':
            return iconMap('/assets/icon/PDF.svg', 'pdf', className, height, width);
        case 'doc':
        case 'docx':
            return iconMap('/assets/icon/DOC.svg', 'word', className, height, width);
        case 'txt':
            return iconMap('/assets/icon/TXT.svg', 'text', className, height, width);
        case 'html':
            return iconMap('/assets/icon/HTML.svg', 'html', className, height, width);
        case 'xml':
            return iconMap('/assets/icon/XML.svg', 'xml', className, height, width);
        case 'java':
            return iconMap('/assets/icon/JAVA.svg', 'java', className, height, width);
        case 'hwp':
            return iconMap('/assets/icon/HWP.svg', 'hwp', className, height, width);
        case 'hwpx':
            return iconMap('/assets/icon/HWPX.svg', 'hwpx', className, height, width);

        // 스프레드시트
        case 'xls':
        case 'xlsx':
            return iconMap('/assets/icon/XSL.svg', 'excel', className, height, width);
        case 'csv':
            return iconMap('/assets/icon/CSV.svg', 'csv', className, height, width);

        // 프레젠테이션
        case 'ppt':
        case 'pptx':
            return iconMap('/assets/icon/PPT.svg', 'powerpoint', className, height, width);
        case 'pub':
            return iconMap('/assets/icon/PUB.svg', 'publisher', className, height, width);

        // 이미지 파일
        case 'jpg':
        case 'jpeg':
            return iconMap('/assets/icon/JPG.svg', 'jpg', className, height, width);
        case 'png':
            return iconMap('/assets/icon/PNG.svg', 'png', className, height, width);
        case 'gif':
            return iconMap('/assets/icon/GIFF.svg', 'gif', className, height, width);
        case 'bmp':
            return iconMap('/assets/icon/BMP.svg', 'bmp', className, height, width);
        case 'svg':
            return iconMap('/assets/icon/SVG.svg', 'svg', className, height, width);
        case 'tiff':
            return iconMap('/assets/icon/TIFF.svg', 'tiff', className, height, width);
        case 'raw':
            return iconMap('/assets/icon/RAW.svg', 'raw', className, height, width);
        case 'psd':
            return iconMap('/assets/icon/PSD.svg', 'photoshop', className, height, width);
        case 'ai':
            return iconMap('/assets/icon/AI.svg', 'illustrator', className, height, width);
        case 'eps':
            return iconMap('/assets/icon/EPS.svg', 'eps', className, height, width);

        // 비디오 파일
        case 'mp4':
            return iconMap('/assets/icon/MP4.svg', 'mp4', className, height, width);
        case 'mov':
            return iconMap('/assets/icon/MOV.svg', 'mov', className, height, width);
        case 'avi':
            return iconMap('/assets/icon/AVI.svg', 'avi', className, height, width);
        case 'flv':
            return iconMap('/assets/icon/FLV.svg', 'flv', className, height, width);
        case 'mpeg':
            return iconMap('/assets/icon/MPEG.svg', 'mpeg', className, height, width);

        // 오디오 파일
        case 'mp3':
            return iconMap('/assets/icon/MP3.svg', 'mp3', className, height, width);
        case 'wav':
            return iconMap('/assets/icon/WAV.svg', 'wav', className, height, width);
        case 'wma':
            return iconMap('/assets/icon/WMA.svg', 'wma', className, height, width);
        case 'mid':
            return iconMap('/assets/icon/MID.svg', 'midi', className,height, width);

        // 압축 파일
        case 'zip':
            return iconMap('/assets/icon/ZIP.svg', 'zip', className,height, width);
        case 'rar':
            return iconMap('/assets/icon/RAR.svg', 'rar', className,height, width);
        case 'iso':
            return iconMap('/assets/icon/ISO.svg', 'iso', className,height, width);

        // 실행 파일
        case 'exe':
            return iconMap('/assets/icon/EXE.svg', 'executable', className,height, width);
        case 'dll':
            return iconMap('/assets/icon/DLL.svg', 'dll', className,height, width);

        // 데이터베이스
        case 'mdb':
            return iconMap('/assets/icon/MDB.svg', 'database', className,height, width);

        // CAD
        case 'dwg':
            return iconMap('/assets/icon/DWG.svg', 'cad', className,height, width);

        // 기타
        case 'crd':
            return iconMap('/assets/icon/CRD.svg', 'card', className,height, width);
        case 'ps':
            return iconMap('/assets/icon/PS.svg', 'postscript', className,height, width);
        case 'rss':
            return iconMap('/assets/icon/RSS.svg', 'rss', className,height, width);

        // 기본 아이콘
        default:
            return iconMap('/assets/icon/DEFAULT.svg', 'file', className, height, width);
    }
};
