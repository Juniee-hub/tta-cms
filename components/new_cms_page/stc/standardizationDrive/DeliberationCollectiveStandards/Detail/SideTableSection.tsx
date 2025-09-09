import { cn } from '@/lib/utils';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import { SingleFileInput } from '@/components/new_cms/stc/input/FileInput';
import SectionTitle from '@/components/new_cms/stc/text/SectionTitle';
import Input from '@/components/ui/new-cms/Input';

export default function SideTableSection() {
    const TITLE = `과제채택(2024-04-12)`;
    const styles = { ctn: `w-[508px] h-auto self-start  flex flex-col bg-white p-5 rounded-[10px] shadow-lg` };

    const TableSection = () => {
        const TABLE_DATA = [
            {
                title: { width: 'w-[158px]', title: `처리단계`, className: `font-semibold` },
                content: <DataContent>단체표준안심의</DataContent>,
            },
            {
                title: { width: 'w-[158px]', title: `입력일`, className: `font-semibold` },
                content: <DataContent>2024-07-02</DataContent>,
            },
            {
                title: { width: 'w-[158px]', title: `추진처리일`, className: `font-semibold` },
                content: <DataContent>2024-06-28</DataContent>,
            },
            {
                title: { width: 'w-[158px]', title: `관련회의명`, className: `font-semibold` },
                content: <DataContent>제105차 표준총회 회의</DataContent>,
            },

            {
                title: { width: 'w-[158px]', title: `주요추진내역/결과`, className: `font-semibold` },
                content: (
                    <>
                        <Input name="주요추진내역/결과" />
                    </>
                ),
            },
            {
                title: { width: 'w-[158px] shrink-0 min-w-[158px]', title: `초안파일`, className: `font-semibold` },
                content: (
                    <>
                        <SingleFileInput height="h-[44px]" />
                    </>
                ),
            },
            {
                title: { width: 'w-[158px]', title: `최종파일`, className: `font-semibold` },
                content: <SingleFileInput height="h-[44px]" />,
            },
            {
                title: { width: 'w-[158px]', title: `관련문서`, className: `font-semibold` },
                content: <SingleFileInput height="h-[44px]" />,
            },
        ];

        return <TitleLeftTable data={TABLE_DATA} variant="gray" className="h-auto" />;
    };
    return (
        <div className={styles.ctn}>
            <SectionTitle>{TITLE}</SectionTitle>
            <TableSection />
        </div>
    );
}
