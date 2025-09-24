'use client';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import DextEditor from '@/components/new_cms/common/editor/DextEditor';

export default function TableSection() {
    const TABLE_DATA_TOP = [
        {
            title: { width: 'w-[210px]', title: `등록일`, className: `font-semibold` },
            content: <DataContent>YYYY-MM-DD</DataContent>,
        },
        {
            title: { width: 'w-[210px]', title: `제목`, className: `font-semibold`, isRedSub: true },
            content: <DataContent>제목 텍스트</DataContent>,
        },
        [
            {
                title: { width: 'w-[210px]', title: `작성자 ID`, className: `font-semibold`, isRedSub: true },
                content: <DataContent>작성자 ID</DataContent>,
            },
            {
                title: { width: 'w-[210px]', title: `이메일`, className: `font-semibold`, isRedSub: true },
                content: <DataContent>이메일</DataContent>,
            },
        ],

        {
            title: { width: 'w-[210px]', title: `내용`, className: `font-semibold` },
            content: <DataContent>사용자 질문 내용</DataContent>,
            contentClassName: `h-[150px] justify-start`,
        },

        {
            title: { width: 'w-[210px]', title: `답변`, className: `font-semibold`, isRedSub: true },
            content: <DextEditor height="h-[358px]" />,
        },

        {
            title: { width: 'w-[210px]', title: `첨부파일`, className: `font-semibold` },
            content: <SingleFileInput height="h-[44px]" />,
        },
    ];

    return <TitleLeftTable data={TABLE_DATA_TOP} variant="gray" className="border-t-[1px] border-t-[#1e2124]" />;
}
