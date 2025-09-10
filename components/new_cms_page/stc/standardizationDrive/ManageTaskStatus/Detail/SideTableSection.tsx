import { cn } from '@/lib/utils';
import TitleLeftTable from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTable';
import DataContent from '@/components/new_cms/stc/table/content/DataContent';
import { SingleFileInput } from '@/components/new_cms/common/form/FileInput';
import Input from '@/components/ui/new-cms/Input';

export default function SideTableSection() {
    const styles = { ctn: `w-[508px] h-auto self-start  flex flex-col gap-2.5 bg-white p-5 rounded-[10px] shadow-lg` };

    const ScrollSection = () => {
        const styles = { ctn: `w-full border-t-[2px] border-t-[#131416] flex overflow-auto max-h-[250px]`, text: `whitespace-pre-wrap font-medium text-[15px]  text-[#1e2124]`, innerCtn: `py-[10px]` };
        const DATA = `과제채택(YYYY-MM-DD)\n초안작성중(YYYY-MM-DD)\n초안작성완료(YYYY-MM-DD)\n의견수렴시작(YYYY-MM-DD)\n의견수렴완료(YYYY-MM-DD)\n의견수렴결과검토(YYYY-MM-DD)\n의견수렴결과검토완료(YYYY-MM-DD)\n표준안심의(YYYY-MM-DD)\n운영위원회조정(YYYY-MM-DD)\n단체표준안심의(YYYY-MM-DD)\n표준공고(YYYY-MM-DD)\n과제채택(YYYY-MM-DD)\n초안작성중(YYYY-MM-DD)\n초안작성완료(YYYY-MM-DD)\n의견수렴시작(YYYY-MM-DD)\n의견수렴완료(YYYY-MM-DD)\n의견수렴결과검토(YYYY-MM-DD)\n의견수렴결과검토완료(YYYY-MM-DD)\n표준안심의(YYYY-MM-DD)\n운영위원회조정(YYYY-MM-DD)\n단체표준안심의(YYYY-MM-DD)\n표준공고(YYYY-MM-DD)`;
        return (
            <div className={cn(styles.ctn)}>
                <div className={cn(styles.innerCtn)}>
                    <p className={cn(styles.text)}>{DATA}</p>
                </div>
            </div>
        );
    };
    const TableSection = () => {
        const TABLE_DATA = [
            {
                title: { width: 'w-[158px]', title: `처리단계`, className: `font-semibold` },
                content: <DataContent>표준공고</DataContent>,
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
                content: <DataContent>제000차 표준총회 회의</DataContent>,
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
            <ScrollSection />
            <TableSection />
        </div>
    );
}
