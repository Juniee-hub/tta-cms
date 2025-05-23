import React from 'react';

const UserStatusBar = () => {
    return (
        <div className="flex h-[69px] w-full justify-end gap-5 self-stretch border-b border-[#dddddd] bg-white px-5 py-[17px]">
            <div className="flex items-center gap-5 self-stretch">
                <div className="flex gap-1">
                    <p className="text-[15px] font-bold text-[#1e2124]">사용자: </p>
                    <p className="text-[15px] text-[#1e2124]">txt</p>
                </div>
                <div className="flex gap-1">
                    <p className="text-[15px] font-bold text-[#1e2124]">로그인 시간:</p>
                    <p className="text-[15px] text-[#1e2124]">2025-04-23 14:54</p>
                </div>
            </div>
            <button className="flex items-center justify-center gap-2.5 rounded-[20px] border border-solid border-[#cdd1d0] bg-white px-2 py-1.5">
                <p className="text-[15px] font-medium leading-[10%] text-[#464c53]">로그아웃</p>
            </button>
        </div>
    );
};

export default UserStatusBar;
