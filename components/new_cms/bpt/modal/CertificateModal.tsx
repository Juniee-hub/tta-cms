'use client';

import React from 'react';
import TableHeaderCell from '@/components/new_cms/common/table/TableHeaderCell';
import TableRowCell from '@/components/new_cms/common/table/TableRowCell';
import Pagination from '@/components/new_cms/common/Pagination';

const mockData = [
    { title: 'No', content: '00' },
    { title: '회사(단체)명', content: '(재)한국화학융합시험연구원' },
    { title: '주소', content: '경기도 과천시 교육원로 98' },
    { title: '대표자명', content: '김현철' },
    { title: '사업 참가일', content: '2025-01-01' },
    { title: '기간', content: '2025-01-01 ~ 2025-03-21' },
    { title: '사업참가구분', content: '정회원' },
    { title: '분담등급', content: '‘분담등급’' },
];

export default function CertificateModal() {
    return (
        <div>
            <div className=" border-t border-[#1e2124]">
                {mockData.map((item, idx) => (
                    <div key={idx + item.title} className="flex h-[60px] border-b border-[#cdd1d0]">
                        <div className="flex  w-[180px] items-center border-solid border-[#cdd1d0] bg-[#ecf2fe] px-6">
                            <p className="text-[15px] font-semibold  text-[#052561]">{item.title}</p>
                        </div>
                        <div className="flex grow items-center self-stretch border-solid border-[#cdd1d0] bg-white px-6 py-2.5">
                            <p className="text-[15px] font-medium  text-[#1e2124]">{item.content}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-[24px] flex flex-col items-center">
                <p className="text-center text-[15px]  font-bold text-[#1e2124]">
                    위 회사(협회, 연구소, 원)는 <span className="font-bold text-[#083891]">본 협회 사업참가규정 제3조에 의한 2025년도 사업참가자임</span>을 확인함.
                </p>
                <div className="mt-[20px] flex justify-center gap-5 self-stretch">
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>2025</span>년
                    </p>
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>04</span>월
                    </p>
                    <p className="text-[15px] font-medium  text-[#1e2124]">
                        <span>30</span>일
                    </p>
                </div>
                <p className="flex self-stretch justify-center gap-5">
                    <span className="text-[15px] font-semibold  text-[#58616a]">회장</span>
                    <span className="text-[15px] font-normal  text-[#1e2124]">홍 길 동</span>
                    <span className="text-[15px] font-normal  text-[#131416]">(인)</span>
                </p>
                <img className="mt-[20px]" src="/assets/images/tta-logo.png" alt="tta-logo" />
            </div>
            <div></div>
        </div>
    );
}
