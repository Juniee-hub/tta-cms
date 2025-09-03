'use client';
import { cn } from '@/lib/utils';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';

const TITLE = `지식재산권 관련 사항`;
const INNER_TITLE = `(관련있는 지식재산권에 대해 취급 확약서(지식재산권 인지자) 양식 작성 후 우편제출)`;

export default function IntellectualPropertyRightsSection() {
    const styles = { innerTitle: `text-[16px] font-normal` };
    const fakeFile = new File(['Hello, this is a test file.'], '준용표준 첨부파일.pdf', {
        type: 'text/plain',
    });
    const TABLE_DATA = [
        {
            title: { width: 'w-[210px]', title: `관련여부` },
            content: <DataContent>관련 있음</DataContent>,
        },
    ];
    return (
        <div>
            <SectionTitle isSub={true}>
                {TITLE}
                <span className={cn(styles.innerTitle)}> {INNER_TITLE}</span>
            </SectionTitle>
            <TitleLeftTable data={TABLE_DATA} />
        </div>
    );
}
