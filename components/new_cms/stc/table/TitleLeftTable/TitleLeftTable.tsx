import { cn } from '@/lib/utils';
import { useId } from 'react';
import TitleLeftTableTitleCell from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTableTitleCell';
import TitleLeftTableContentCell from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTableContentCell';

interface DataItem {
    title: { width: string; title: string; children?: React.ReactNode; isSub?: boolean; className?: string; innerClassName?: string };
    content: React.ReactNode;
    rowClassName?: string;
    contentClassName?: string;
}
type DataRow = DataItem | DataItem[];

interface Props {
    data: DataRow[];
    variant?: string;
    className?: string;
}

export default function TitleLeftTable({ data, variant = 'blue', className }: Props) {
    const styles = { ctn: `border-t-[1px] border-t-[#cdd1d0]`, rowCtn: `flex border-b-[1px] border-b-[#cdd1d0] w-full` };

    const id = useId();
    return (
        <div className={cn(styles.ctn, className)}>
            {data.map((row, idx) => {
                if (Array.isArray(row)) {
                    return (
                        <div className={cn(`flex w-full`)} key={id + idx}>
                            {row.map((item, itemIdx) => (
                                <div className={cn(styles.rowCtn, item.rowClassName)} key={id + itemIdx}>
                                    <TitleLeftTableTitleCell
                                        width={item.title.width}
                                        title={item.title.title}
                                        isSub={item.title?.isSub}
                                        variant={variant}
                                        className={item?.title?.className}
                                        innerClassName={item?.title?.innerClassName}
                                    >
                                        {item.title.children && item.title.children}
                                    </TitleLeftTableTitleCell>
                                    <TitleLeftTableContentCell className={item.contentClassName} variant={variant}>
                                        {item.content}
                                    </TitleLeftTableContentCell>
                                </div>
                            ))}
                        </div>
                    );
                } else {
                    return (
                        <div key={id + idx} className={cn(styles.rowCtn, row.rowClassName)}>
                            <TitleLeftTableTitleCell
                                width={row.title.width}
                                title={row.title.title}
                                innerClassName={row?.title?.innerClassName}
                                isSub={row.title?.isSub}
                                variant={variant}
                                className={row?.title?.className}
                            >
                                {row.title.children && row.title.children}
                            </TitleLeftTableTitleCell>
                            <TitleLeftTableContentCell className={row.contentClassName} variant={variant}>
                                {row.content}
                            </TitleLeftTableContentCell>
                        </div>
                    );
                }
            })}
        </div>
    );
}
