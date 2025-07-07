'use client';

import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Title from '@/components/ui/new-cms/Title';
import TableSection from './TableSection';
import BottomSection from './BottomSection';
import { TDC } from '@/constants/routes';

export interface SearchType {
    state: string;
    searchValue: string;
}

const SettingsCategory = () => {
    const [selectedRows, setSelectedRows] = useState<string[]>([]);

    const handleRowSelect = (id: string) => {
        setSelectedRows((prev) => (prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]));
    };

    const searchParams = useSearchParams();
    const currentPage = Number(searchParams?.get('page')) || 1;
    const router = useRouter();

    const onPageChange = (pageNumber: number) => {
        router.push(`${TDC.SETTINGS.CATEGORY}?page=${pageNumber}`);
    };

    return (
        <>
            <Title>분류 및 설정 관리</Title>
            <section className="my-5 ml-2 text-[15px]">
                <li>용어사전 웹 화면 통합검색결과 “시사상식“ 탭에서 “제목별 보기“에 표시되는 카테고리.</li>
                <li>용어사전 관리도구 용어집필화면에서 대분류 “시사용어집“ 선택, 출처 카테고리에서 선택, 소분류 “용어 소분류＂에서 별도관리.</li>
            </section>
            <TableSection selectedRows={selectedRows} setSelectedRows={setSelectedRows} handleRowSelect={handleRowSelect} />
            <BottomSection currentPage={currentPage} onPageChange={onPageChange} renderCount={10} totalCount={30} selectedRows={selectedRows} />
        </>
    );
};

export default SettingsCategory;
