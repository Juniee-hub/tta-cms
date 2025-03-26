'use client';

import { useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { DownloadFormButton, SecondaryFormButton } from '@/components/common/button/form';
import LoadingDialog from '@/components/common/form/Loading';

const UserDataTab = () => {
    const [downloadOptions, setDownloadOptions] = useState({
        compInfo: false,
        expertInfo: false,
    });

    const { postDownloadComps, postDownloadExperts } = useApiAdvisorySystem();

    const [isLoading, setIsLoading] = useState(false);

    const handleDownloadComps = async () => {
        setIsLoading(true);
        try {
            const response = await postDownloadComps();
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '기업정보.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('기업정보 다운로드 실패:', error);
        }
        setIsLoading(false);
    };

    const handleDownloadExperts = async () => {
        setIsLoading(true);
        try {
            const response = await postDownloadExperts();
            const blob = new Blob([response.blob], { type: 'application/octet-stream' });
            let fileName = response.fileName;
            if (!fileName) {
                fileName = '전문가정보.xlsx';
            }
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('전문가정보 다운로드 실패:', error);
        }
        setIsLoading(false);
    };

    const handleUserDataDownload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (downloadOptions.compInfo) await handleDownloadComps();
        if (downloadOptions.expertInfo) await handleDownloadExperts();
    };

    return (
        <div className="panel">
            <form className="py-4" onSubmit={handleUserDataDownload}>
                <h1 className="mb-4 text-2xl font-bold">사용자 데이터 관리</h1>


                <div className="w-full rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
                    <div className="mb-4 flex items-start gap-8">
                        <label className="w-[8.25rem] min-w-[8.25rem] font-bold">다운로드 항목 선택</label>
                        <div className="flex items-center gap-2">
                            <DownloadFormButton
                                type="button"
                                text="기업 정보 다운로드"
                                onClick={handleDownloadComps}
                            />

                            <DownloadFormButton
                                type="button"
                                text="전문가 정보 다운로드"
                                onClick={handleDownloadExperts}
                            />
                            
                        </div>
                    </div>
                </div>
            </form>
            <LoadingDialog isLoading={isLoading} />
        </div>
    );
};

export default UserDataTab;
