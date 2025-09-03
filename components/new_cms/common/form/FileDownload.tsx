import React from 'react';

interface Props {
    name: string;
    file: File;
    className?: string;
}

const FileDownload = ({ name, file, className }: Props) => {
    const onFileDownload = () => {
        const url = URL.createObjectURL(file);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.name || name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div onClick={onFileDownload} className={`${className} flex h-[44px] min-w-[184px] max-w-[231px] cursor-pointer items-center justify-between gap-[4px]  rounded-[5px] bg-[#ecf2fe] p-3.5`}>
            <div className="flex items-center gap-[4px] overflow-hidden">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M9.87645 4.10326C11.6808 2.29891 14.6063 2.29891 16.4106 4.10327C18.2149 5.90763 18.2149 8.83307 16.4106 10.6374L9.99324 17.0547C9.73289 17.3151 9.31078 17.3151 9.05043 17.0547C8.79008 16.7944 8.79008 16.3723 9.05043 16.1119L15.4678 9.69461C16.7514 8.41096 16.7514 6.32974 15.4678 5.04607C14.1841 3.76243 12.1029 3.76241 10.8192 5.04608L4.10159 11.7637C4.10159 11.7637 4.10159 11.7637 4.10159 11.7637C3.29861 12.5667 3.2986 13.8686 4.10159 14.6716C4.90457 15.4746 6.20646 15.4746 7.00945 14.6716L13.0365 8.64456C13.3255 8.35557 13.3255 7.887 13.0365 7.59801C12.7476 7.30904 12.2789 7.30904 11.99 7.59801L6.26324 13.3248C6.00289 13.5851 5.58078 13.5851 5.32043 13.3248C5.06008 13.0644 5.06008 12.6423 5.32043 12.382L11.0472 6.65522C11.0471 6.65523 11.0472 6.65522 11.0472 6.65522C11.8568 5.84553 13.1697 5.84552 13.9793 6.65522C14.789 7.46491 14.789 8.77766 13.9793 9.58734L7.95226 15.6144C6.62858 16.9381 4.48246 16.9381 3.15877 15.6144C1.8351 14.2907 1.8351 12.1446 3.15877 10.8209L9.87645 4.10326Z"
                        fill="#256EF4"
                    />
                </svg>
                <p className="overflow-hidden truncate whitespace-nowrap text-[15px] font-semibold  text-[#1e2124]">{file.name || '첨부파일.jpg'}</p>
            </div>
            <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="14" height="16" viewBox="0 0 14 16" fill="none">
                <path
                    d="M1 14.287C1.30353 14.5835 1.71521 14.75 2.14446 14.75H11.8555C12.2848 14.75 12.6965 14.5835 13 14.287M7.0009 1.25V10.2068M7.0009 10.2068L10.7004 6.78447M7.0009 10.2068L3.30144 6.78447"
                    stroke="#052561"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </div>
    );
};

export default FileDownload;
