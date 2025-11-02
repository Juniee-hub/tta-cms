'use client';

import React, { useState } from 'react';
import {
    useGetCMSExpertList,
    useGetCMSExpertDetail,
    useUpdateCMSExpertList,
    useDownExcelCMSExpertList,
} from '@/components/new_cms_page/ise/Member';

/**
 * ISE CMS 회원관리 사용 예제
 * 
 * 이 컴포넌트는 회원관리 API를 사용하는 방법을 보여줍니다.
 */
export default function MemberExample() {
    const [selectedExpertId, setSelectedExpertId] = useState<string>('');
    const [searchValue, setSearchValue] = useState<string>('');

    // 전문가 목록 조회
    const { data: experts, isLoading: expertsLoading } = useGetCMSExpertList({
        searchKeyword: 'expertName',
        searchValue: searchValue,
        page: 0,
        size: 20,
    });

    // 전문가 상세 조회
    const { data: expertDetail, isLoading: detailLoading } = useGetCMSExpertDetail({
        expertId: selectedExpertId,
    });

    // 전문가 정보 수정
    const { mutate: updateExpert, isPending: isUpdating } = useUpdateCMSExpertList();

    // 엑셀 다운로드
    const { mutate: downloadExcel, isPending: isDownloading } = useDownExcelCMSExpertList();

    const handleUpdate = () => {
        if (!expertDetail) return;

        updateExpert({
            expertId: expertDetail.expertId,
            expertName: expertDetail.expertName,
            expertEmail: expertDetail.expertEmail,
            expertStatus: 'ACTIVE',
        });
    };

    const handleExcelDownload = () => {
        downloadExcel({
            expertStatus: 'ACTIVE',
        });
    };

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">회원관리</h1>

            {/* 검색 */}
            <div className="flex gap-2">
                <input
                    type="text"
                    className="flex-1 px-3 py-2 border rounded-lg"
                    placeholder="전문가 이름 검색"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                />
                <button
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
                    onClick={handleExcelDownload}
                    disabled={isDownloading}
                >
                    {isDownloading ? '다운로드 중...' : '엑셀 다운로드'}
                </button>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* 전문가 목록 */}
                <div className="p-4 bg-white rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-4">전문가 목록</h2>
                    {expertsLoading ? (
                        <p>로딩 중...</p>
                    ) : (
                        <div className="space-y-2">
                            <p className="text-sm text-gray-600 mb-2">
                                전체: {experts?.totalCount}명
                            </p>
                            <div className="max-h-96 overflow-y-auto space-y-2">
                                {experts?.experts.map((expert) => (
                                    <div
                                        key={expert.expertId}
                                        className={`p-3 border rounded cursor-pointer hover:bg-gray-50 ${
                                            selectedExpertId === expert.expertId
                                                ? 'border-blue-500 bg-blue-50'
                                                : ''
                                        }`}
                                        onClick={() => setSelectedExpertId(expert.expertId)}
                                    >
                                        <p className="font-medium">{expert.expertName}</p>
                                        <p className="text-sm text-gray-600">{expert.expertEmail}</p>
                                        <p className="text-sm text-gray-500">
                                            {expert.expertOrg} - {expert.expertPosition}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* 전문가 상세 */}
                <div className="p-4 bg-white rounded-lg shadow">
                    <h2 className="text-lg font-semibold mb-4">전문가 상세</h2>
                    {!selectedExpertId ? (
                        <p className="text-gray-500">전문가를 선택해주세요.</p>
                    ) : detailLoading ? (
                        <p>로딩 중...</p>
                    ) : expertDetail ? (
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    이름
                                </label>
                                <p className="mt-1">{expertDetail.expertName}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    이메일
                                </label>
                                <p className="mt-1">{expertDetail.expertEmail}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    연락처
                                </label>
                                <p className="mt-1">
                                    {expertDetail.expertPhone} / {expertDetail.expertMobile}
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    소속
                                </label>
                                <p className="mt-1">
                                    {expertDetail.expertOrg} - {expertDetail.expertDept}
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    직위
                                </label>
                                <p className="mt-1">{expertDetail.expertPosition}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    전문분야
                                </label>
                                <p className="mt-1">{expertDetail.expertField}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    주소
                                </label>
                                <p className="mt-1">
                                    ({expertDetail.expertZipCode}) {expertDetail.expertAddr}{' '}
                                    {expertDetail.expertAddrDetail}
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">
                                    상태
                                </label>
                                <p className="mt-1">{expertDetail.expertStatus}</p>
                            </div>
                            <button
                                className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
                                onClick={handleUpdate}
                                disabled={isUpdating}
                            >
                                {isUpdating ? '수정 중...' : '정보 수정'}
                            </button>
                        </div>
                    ) : (
                        <p className="text-red-500">데이터를 불러올 수 없습니다.</p>
                    )}
                </div>
            </div>
        </div>
    );
}




