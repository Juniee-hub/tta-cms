'use client';

import { useState } from 'react';
import { useApiAdvisorySystem } from '@/services/advisorySystem';
import { SecondaryFormButton } from '@/components/common/button/form';

const UserDataTab = () => {
    const [downloadOptions, setDownloadOptions] = useState({
        compInfo: false,
        expertInfo: false,
    });

    const { postDownloadComps, postDownloadExperts } = useApiAdvisorySystem();

    const handleDownloadComps = async () => {
        try {
            const response = await postDownloadComps();
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '기업정보.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('기업정보 다운로드 실패:', error);
        }
    };

    const handleDownloadExperts = async () => {
        try {
            const response = await postDownloadExperts();
            const blob = new Blob([response], { type: 'application/octet-stream' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', '전문가정보.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('전문가정보 다운로드 실패:', error);
        }
    };

    const handleUserDataDownload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (downloadOptions.compInfo) await handleDownloadComps();
        if (downloadOptions.expertInfo) await handleDownloadExperts();
    };

    return (
        <form className="py-4" onSubmit={handleUserDataDownload}>
            <div className="mb-4">
                <label className="mb-2 block text-sm font-semibold">다운로드 항목 선택</label>
                <div className="flex items-center space-x-4">
                    <label className="flex items-center">
                        <input type="checkbox" checked={downloadOptions.compInfo} onChange={(e) => setDownloadOptions({ ...downloadOptions, compInfo: e.target.checked })} className="form-checkbox" />
                        <span className="ml-2">기업정보</span>
                    </label>
                    <label className="flex items-center">
                        <input
                            type="checkbox"
                            checked={downloadOptions.expertInfo}
                            onChange={(e) => setDownloadOptions({ ...downloadOptions, expertInfo: e.target.checked })}
                            className="form-checkbox"
                        />
                        <span className="ml-2">전문가정보</span>
                    </label>
                </div>
            </div>
            {/* <button type="submit" className="tta-btn tta-btn--md tta-btn-secondary">
                다운로드
            </button> */}
            <SecondaryFormButton type="button" text="다운로드" />
        </form>
    );
};

export default UserDataTab;
