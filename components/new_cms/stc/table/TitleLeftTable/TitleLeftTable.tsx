import { cn } from '@/lib/utils';
import React, { useId } from 'react';
import TitleLeftTableTitleCell from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTableTitleCell';
import TitleLeftTableContentCell from '@/components/new_cms/stc/table/TitleLeftTable/TitleLeftTableContentCell';

interface DataItemType {
    title: { width: string; title: string; children?: React.ReactNode; isSub?: boolean; className?: string; innerClassName?: string; minHeight?: string; isRedSub?: boolean };
    content: React.ReactNode;
    rowClassName?: string;
    contentClassName?: string;
    isCol?: boolean;
}

type RowSegmentType = DataItemType | DataItemType[];

type DataRowType = DataItemType | RowSegmentType[];

interface Props {
    data: DataRowType[];
    variant?: string;
    className?: string;
}

export default function TitleLeftTable({ data, variant = 'blue', className }: Props) {
    const styles = { ctn: `border-t-[1px] border-t-[#cdd1d0]`, rowCtn: `flex border-b-[1px] border-b-[#cdd1d0] w-full` };

    const id = useId();

    const renderItemRow = (item: DataItemType, key: React.Key, extraRowClass?: string) => (
        <div className={cn(styles.rowCtn, item.rowClassName, extraRowClass)} key={key}>
            <TitleLeftTableTitleCell
                width={item.title.width}
                title={item.title.title}
                isSub={item.title?.isSub}
                isRedSub={item.title?.isRedSub}
                variant={variant}
                className={item?.title?.className}
                minHeight={item?.title?.minHeight}
                innerClassName={item?.title?.innerClassName}
            >
                {item.title.children && item.title.children}
            </TitleLeftTableTitleCell>

            <TitleLeftTableContentCell className={item.contentClassName} variant={variant}>
                {item.content}
            </TitleLeftTableContentCell>
        </div>
    );

    const renderColumnStack = (colItem: DataItemType, k: string) => {
        const childrenArray = React.Children.toArray(colItem.content);
        return childrenArray.map((child, idx) => {
            const isFirst = idx === 0;
            const subItem: DataItemType = {
                ...colItem,
                title: {
                    ...colItem.title,
                    title: isFirst ? colItem.title.title : '',
                    isSub: !isFirst,
                },
                content: child,
            };
            const extra = idx === childrenArray.length - 1 ? 'last:border-b-0' : undefined;
            return renderItemRow(subItem, `${k}-${idx}`, extra);
        });
    };

    const renderSingleCellColumn = (item: DataItemType, k: string) => (
        <div className="flex flex-1 items-stretch" key={k}>
            {renderItemRow(item, `${k}-row`)}
        </div>
    );

    const renderRow = (row: DataRowType, rowIdx: number) => {
        if (!Array.isArray(row)) {
            return renderItemRow(row, `${id}-r-${rowIdx}`);
        }

        return (
            <div className="flex w-full items-stretch" key={`${id}-rwrap-${rowIdx}`}>
                {row.map((segment, segIdx) => {
                    if (Array.isArray(segment)) {
                        return (
                            <div className={cn(styles.rowCtn, 'w-auto flex-col')} key={segIdx + id}>
                                {segment.map((colItem, colIdx) => {
                                    if (colItem.isCol) {
                                        return renderColumnStack(colItem, `${id}-col-${rowIdx}-${segIdx}-${colIdx}`);
                                    } else {
                                        return renderSingleCellColumn(colItem, `${id}-col-${rowIdx}-${segIdx}-${colIdx}`);
                                    }
                                })}
                            </div>
                        );
                    }

                    return segment.isCol ? renderColumnStack(segment, `${id}-col-${rowIdx}-${segIdx}`) : renderSingleCellColumn(segment, `${id}-col-${rowIdx}-${segIdx}`);
                })}
            </div>
        );
    };

    return <div className={cn(styles.ctn, className)}>{data.map(renderRow)}</div>;
}
