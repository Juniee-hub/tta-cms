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
            <div className="w-1/6 border-r border-gray-300 bg-gray-50 p-4">
                <ul className="list-none text-sm">
                    <li className="mb-2 font-bold">
                        <div className="flex cursor-pointer items-center" onClick={() => toggleDropdown('adminMenu')}>
                            <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">{openSections.adminMenu ? '-' : '+'}</span>
                            관리자메뉴
                        </div>
                        {openSections.adminMenu && (
                            <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                <li className="relative mb-2 cursor-pointer before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                    <div className="flex cursor-pointer items-center" onClick={() => toggleDropdown('standardPortal')}>
                                        <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                            {openSections.standardPortal ? '-' : '+'}
                                        </span>
                                        표준화포털
                                    </div>
                                    {openSections.standardPortal && (
                                        <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                            <li className="relative mb-1 pl-4 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                대시보드
                                            </li>
                                            <li className="relative mb-1 pl-0">
                                                <div className="flex cursor-pointer items-center" onClick={() => toggleDropdown('userManagement')}>
                                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                        {openSections.userManagement ? '-' : '+'}
                                                    </span>
                                                    사용자 관리
                                                </div>
                                                {openSections.userManagement && (
                                                    <ul className="ml-2 mt-1 border-l border-dotted border-gray-400 pl-4">
                                                        <li className="relative mb-1 pl-4 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            회원 관리
                                                        </li>
                                                        <li className="relative mb-1 pl-4 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            권한자 관리
                                                        </li>
                                                        <li className="relative mb-1 pl-4 before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400">
                                                            개인 정보처리방침
                                                        </li>
                                                    </ul>
                                                )}
                                            </li>
                                            <li className="mb-2 cursor-pointer pl-0" onClick={() => toggleDropdown('alertCenter')}>
                                                <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                    {openSections.alertCenter ? '-' : '+'}
                                                </span>
                                                알림마당
                                            </li>
                                            <li className="mb-2 cursor-pointer pl-0" onClick={() => toggleDropdown('participant')}>
                                                <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                    {openSections.participant ? '-' : '+'}
                                                </span>
                                                사업참가자
                                            </li>
                                            <li className="mb-2 cursor-pointer pl-0" onClick={() => toggleDropdown('forumResearch')}>
                                                <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                                    {openSections.forumResearch ? '-' : '+'}
                                                </span>
                                                포럼/프라워치
                                            </li>
                                        </ul>
                                    )}
                                </li>
                                {/* Other menu items */}
                                <li
                                    className="relative mb-2 cursor-pointer before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                                    onClick={() => toggleDropdown('permissionManagement')}
                                >
                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
                                        {openSections.permissionManagement ? '-' : '+'}
                                    </span>
                                    사업참가자
                                </li>
                                <li
                                    className="relative mb-2 cursor-pointer before:absolute before:-left-4 before:top-1/2 before:h-0.5 before:w-4 before:border-t before:border-dotted before:border-gray-400"
                                    onClick={() => toggleDropdown('boardManagement')}
                                >
                                    <span className="mr-2 inline-block h-4 w-4 rounded border border-gray-500 bg-gray-200 text-center text-xs font-bold">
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
                    <div className="mb-4 flex items-center">
                        <label className="w-24 font-bold text-gray-800">상위메뉴</label>
                        <input type="text" value="사용자 관리" className="max-w-40 flex-1 rounded border border-gray-300 p-2 focus:outline-none" />
                        <button className="ml-4 rounded bg-primary px-4 py-1 text-white">상위메뉴 변경</button>
                    </div>

                    <div className="mb-4 flex items-center">
                        <label className="w-24 font-bold text-gray-800">메뉴 명</label>
                        <input type="text" value="개인정보처리방침" className="flex-1 rounded border border-gray-300 p-2 focus:outline-none" />
                    </div>

                    <div className="mb-4 flex items-center">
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
                <div className="mt-4 flex justify-end">
                    <button type="button" className="btn btn-primary">
                        수정
                    </button>
                </div>
            </div>
        </div>
    );
}
