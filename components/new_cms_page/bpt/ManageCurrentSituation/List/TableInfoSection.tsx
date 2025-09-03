import Button from '@/components/ui/new-cms/Button';
import React from 'react';

const TableInfoSection = () => {
    const mockData = [
        {
            text: `자격정지`,
            color: `#03163A`,
        },
        {
            text: `삭제`,
            color: `#083891`,
        },
        {
            text: `탈퇴`,
            color: `#256EF4`,
        },
        {
            text: `제명`,
            color: `#86AFF9`,
        },
        {
            text: `투표권 상실`,
            color: `#D8E5FD`,
        },
        {
            text: `납입유예`,
            color: `#8A949E`,
        },
    ];

    const onSaveExcel = () => {
        //TODO: 엑셀 저장 기능 추가
    };

    return <></>;

    return (
        <div className="mb-[20px] mt-[24px] flex flex-col gap-3 self-stretch">
            <p className="text-[19px] font-bold text-[#131416]">{`‘목록 명'`}</p>
            <div className="flex items-center justify-between self-stretch">
                <div className="flex h-[44px] items-center gap-[75px] bg-[#f4f5f6] px-5 py-2.5">
                    <p className="text-center text-[15px] font-bold leading-[10%] text-[#1e2124]">설명</p>
                    <ul className="flex items-center gap-5">
                        {mockData.map((item, idx) => (
                            <li key={item.text + idx} className="flex items-center gap-[5px]">
                                <span className={`block h-[6px] w-[6px] rounded-[50%] `} style={{ backgroundColor: item.color }}></span>
                                <p className="text-center text-[15px] font-normal leading-[10%] text-[#1e2124]">{item.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <Button width="w-[120px]" fontWeight="bold" variant="default" leftIcon={<img src="/cms/assets/icon/EXCEL.svg" alt="excel" className="h-5 w-5" />} onClick={onSaveExcel}>
                        엑셀 저장
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default TableInfoSection;
