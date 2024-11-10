'use client';
import { useState } from 'react';

export default function TreeMenu() {
    const [openSections, setOpenSections] = useState({
        adminMenu: true, // Cấp cao nhất "관리자메뉴"
        standardPortal: true,
        userManagement: true,
        permissionManagement: false,
        boardManagement: false,
        codeManagement: false,
        alertCenter: false,
        participant: false,
        forumResearch: false,
    });

    const toggleDropdown = (section) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <div className="w-1/6 border-r border-gray-300 p-4 bg-gray-50">
                <ul className="list-none text-sm">
                    <li className="mb-2 font-bold">
                        <div className="flex items-center cursor-pointer" onClick={() => toggleDropdown('adminMenu')}>
                            <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                {openSections.adminMenu ? '-' : '+'}
                            </span>
                            관리자메뉴
                        </div>
                        {openSections.adminMenu && (
                            <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                <li className="relative mb-2 cursor-pointer before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                    <div className="flex items-center cursor-pointer" onClick={() => toggleDropdown('standardPortal')}>
                                        <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                            {openSections.standardPortal ? '-' : '+'}
                                        </span>
                                        표준화포털
                                    </div>
                                    {openSections.standardPortal && (
                                        <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                            <li className="relative mb-1 pl-4 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                대시보드
                                            </li>
                                            <li className="relative mb-1 pl-0">
                                                <div className="flex items-center cursor-pointer" onClick={() => toggleDropdown('userManagement')}>
                                                    <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                                        {openSections.userManagement ? '-' : '+'}
                                                    </span>
                                                    사용자 관리
                                                </div>
                                                {openSections.userManagement && (
                                                    <ul className="pl-4 mt-1 ml-2 border-l border-gray-400 border-dotted">
                                                        <li className="relative mb-1 pl-4 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            회원 관리
                                                        </li>
                                                        <li className="relative mb-1 pl-4 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            권한자 관리
                                                        </li>
                                                        <li className="relative mb-1 pl-4 before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            개인 정보처리방침
                                                        </li>
                                                    </ul>
                                                )}
                                            </li>
                                            <li className="pl-0 mb-2 cursor-pointer" onClick={() => toggleDropdown('alertCenter')}>
                                                <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                                    {openSections.alertCenter ? '-' : '+'}
                                                </span>
                                                알림마당
                                            </li>
                                            <li className="pl-0 mb-2 cursor-pointer" onClick={() => toggleDropdown('participant')}>
                                                <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                                    {openSections.participant ? '-' : '+'}
                                                </span>
                                                사업참가자
                                            </li>
                                            <li className="pl-0 mb-2 cursor-pointer" onClick={() => toggleDropdown('forumResearch')}>
                                                <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                                    {openSections.forumResearch ? '-' : '+'}
                                                </span>
                                                포럼/프라워치
                                            </li>
                                        </ul>
                                    )}
                                </li>
                                {/* Other menu items */}
                                <li className="relative mb-2 cursor-pointer before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400" onClick={() => toggleDropdown('permissionManagement')}>
                                    <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                        {openSections.permissionManagement ? '-' : '+'}
                                    </span>
                                    사업참가자
                                </li>
                                <li className="relative mb-2 cursor-pointer before:absolute before:top-1/2 before:-left-4 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400" onClick={() => toggleDropdown('boardManagement')}>
                                    <span className="inline-block w-4 h-4 text-center text-xs font-bold mr-2 bg-gray-200 rounded border border-gray-500">
                                        {openSections.boardManagement ? '-' : '+'}
                                    </span>
                                    포럼/포라워치
                                </li>
                            </ul>
                        )}
                    </li>
                </ul>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6">
                <div className="border border-gray-300 p-4">
                    <div className="flex items-center mb-4">
                        <label className="w-24 font-bold text-gray-800">상위메뉴</label>
                        <input
                            type="text"
                            value="사용자 관리"
                            className="flex-1 max-w-40 border border-gray-300 p-2 rounded focus:outline-none"
                        />
                        <button className="ml-4 px-4 py-1 bg-blue-500 text-white rounded">상위메뉴 변경</button>
                    </div>

                    <div className="flex items-center mb-4">
                        <label className="w-24 font-bold text-gray-800">메뉴 명</label>
                        <input
                            type="text"
                            value="개인정보처리방침"
                            className="flex-1 border border-gray-300 p-2 rounded focus:outline-none"
                        />
                    </div>

                    <div className="flex items-center mb-4">
                        <label className="w-24 font-bold text-gray-800">상태메뉴</label>
                        <div className="flex items-center space-x-4">
                            <label className="flex items-center">
                                <input type="radio" name="status" className="mr-2" />
                                활성화
                            </label>
                            <label className="flex items-center">
                                <input type="radio" name="status" className="mr-2" />
                                비활성화
                            </label>
                        </div>
                    </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end mt-4">
                    <button className="px-5 py-2 bg-blue-900 text-white rounded hover:bg-blue-700">수정</button>
                </div>
            </div>
        </div>
    );
}
