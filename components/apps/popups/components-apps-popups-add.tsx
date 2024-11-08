'use client';
import React, { useState, useRef } from 'react';

const CustomForm = () => {
    const [fileName, setFileName] = useState<string>('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDeleteFile = () => {
        setFileName(''); // Xóa tên file
        if (fileInputRef.current) {
            fileInputRef.current.value = ''; // Reset lại input file
        }
    };

    return (
        <div className="mx-auto w-full rounded-md border border-gray-300 p-6">
            {/* Priority */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">표출 우선순위</label>
                <input type="text" className="form-input flex-1" placeholder="01" />
            </div>

            {/* Title */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">타이틀</label>
                <input type="text" className="form-input flex-1" placeholder="팝업 타이틀 01" />
            </div>

            {/* Registration Date */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">등록일</label>
                <input type="text" className="form-input flex-1" placeholder="2024. 10. 10 (단순표출)" />
            </div>

            {/* Registrar */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">등록자</label>
                <input type="text" className="form-input flex-1" placeholder="김표준 (단순표출)" />
            </div>

            {/* Last Modified Date */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">마지막 수정일</label>
                <input type="text" className="form-input flex-1" placeholder="2024. 10. 20 (단순표출)" />
            </div>

            {/* Last Modifier */}
            <div className="flex items-center border">
                <label className="mt-2 flex h-5 w-32 items-center justify-center text-center text-sm font-medium text-gray-700">마지막 수정자</label>
                <input type="text" className="form-input flex-1" placeholder="김표준 (단순표출)" />
            </div>

            {/* Image */}
            <div className="flex items-center">
                <label className="w-32 border border-gray-300 text-center text-sm font-medium text-gray-700">이미지</label>
                <div className="flex-1 border bg-blue-500 p-4 text-center text-white">
                    “표준화 포탈 관리 기능 테스트용 팝업 입니다.”
                    <br />
                    이용에 불편을 드려 죄송합니다.
                </div>
            </div>

            {/* Image Upload */}
            <div className="flex items-center border border-gray-300">
                <label className="w-32 border-r border-gray-300 text-center text-sm font-medium text-gray-700">이미지 업로드</label>
                <div className="flex flex-1 flex-col space-y-2 p-2">
                    {/* Ô input chọn file */}
                    <div className="relative flex items-center">
                        <input
                            type="file"
                            ref={fileInputRef} // Gán ref cho input file
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    setFileName(file.name); // Hiển thị tên file
                                }
                            }}
                            className="hidden"
                        />
                        <label className="cursor-pointer rounded-l-md border border-gray-300 bg-gray-100 px-3 py-1.5 text-sm text-gray-700">
                            <span>파일선택</span>
                            <input
                                type="file"
                                className="hidden"
                                ref={fileInputRef}
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setFileName(file.name);
                                    }
                                }}
                            />
                        </label>
                        <span className="flex-grow truncate border border-gray-300 px-2 py-1 text-sm text-gray-700">{fileName || '파일을 선택해주세요'}</span>
                        <button className="rounded bg-red-500 px-3 py-1 text-sm text-white" onClick={handleDeleteFile}>
                            파일삭제
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex items-center">
                <label className="w-32 border border-gray-300 text-center text-sm font-medium text-gray-700">다시보지 않기</label>
                <div className="flex flex-1 items-center space-x-4">
                    <label className="flex items-center space-x-2">
                        <input type="radio" name="displayAgain" value="use" className="form-radio border-gray-300" />
                        <span>사용</span>
                    </label>
                    <label className="flex items-center space-x-2">
                        <input type="radio" name="displayAgain" value="no-use" className="form-radio border-gray-300" />
                        <span>미사용</span>
                    </label>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end space-x-4">
                <button className="rounded border border-gray-300 px-4 py-2">목록</button>
                <button className="rounded bg-blue-900 px-4 py-2 text-white">등록</button>
            </div>
        </div>
    );
};

export default CustomForm;
