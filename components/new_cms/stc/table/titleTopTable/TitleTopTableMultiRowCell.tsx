// components/table/titleTopTable/TitleTopTableRowCell.tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { useRouter } from 'next/navigation';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Button from '@/components/ui/new-cms/Button';
import { cn } from '@/lib/utils';
import Input from '@/components/ui/new-cms/Input';
import { useId, useMemo } from 'react';
import { RadioInput } from '@/components/new_cms/stc/input/RadioInput';

// --- 타입들 ---
interface TableRowDataType {
    id?: string | number;
    [key: string]: any;
}

interface ColumnType {
    key: string;
    label: string;
    width: string;
    className?: string;
    onClick?: () => void;
    children?: ColumnType[]; // children 허용(평탄화해서 td 여러 개 지원)
}

interface Props {
    data: TableRowDataType;
    isSelected?: boolean;
    onSelect?: (id: string | number) => void;
    onClick?: (id?: string | number, key?: string) => void;
    columns: ColumnType[];
    redirectUrl?: string;
    isUnClickable?: boolean;
    className?: string;
    children?: React.ReactNode;

    /** ★ 새로 추가: 현재 행의 가장 왼쪽에 임의 <td>들을 직접 주입 (예: rowSpan 셀) */
    leadingCells?: Array<{ key: string; node: React.ReactNode }>;

    /** ★ 새로 추가: 이번 행에서 렌더링을 생략할 컬럼 키들 */
    omitKeys?: string[];
}

// --- 유틸: children 있으면 셀 단위로 평탄화 ---
const flattenColumns = (nodes: ColumnType[]): ColumnType[] => {
    const out: ColumnType[] = [];
    for (const c of nodes) {
        if (c.children && c.children.length > 0) {
            for (const child of c.children) {
                out.push({
                    ...child,
                    className: child.className ?? c.className,
                    onClick: child.onClick ?? c.onClick,
                    width: child.width ?? c.width,
                });
            }
        } else {
            out.push(c);
        }
    }
    return out;
};

const TitleTopTableRowCell = ({ data, isSelected = false, onSelect, columns, className, redirectUrl, isUnClickable = false, onClick, children, leadingCells, omitKeys }: Props) => {
    const id = useId();
    const router = useRouter();
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: String(data.id ?? '') });

    const isCenter = (width: string) => (width === 'w-full' ? 'text-left' : 'text-center');

    const onMoveUrl = (url: string) => window.open(url, '_blank');

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    /** children 포함 컬럼들을 실제 셀 단위로 변환 */
    const flatColumns = useMemo(
        () =>
            flattenColumns(columns).map((c) => ({
                key: c.key,
                label: c.label,
                width: c.width ?? 'w-auto',
                className: c.className,
                onClick: c.onClick,
            })),
        [columns]
    );

    /** 이번 행에서 제외할 키 집합 */
    const omit = useMemo(() => new Set(omitKeys ?? []), [omitKeys]);

    // --- 기존 variantHandler 유지 (필요 분만 발췌) ---
    const variantHandler = (key: string) => {
        switch (key) {
            case 'checkbox':
                return (
                    <div className="flex items-center justify-center">
                        <label className="hidden"></label>
                        <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                                e.stopPropagation();
                                onSelect?.(data.id as string);
                            }}
                            className="h-[20px] w-[20px] cursor-pointer rounded-full"
                        />
                    </div>
                );
            case 'url':
                return (
                    <p onClick={() => onMoveUrl(data[key])} className="w-full cursor-pointer overflow-hidden text-ellipsis text-[15px] font-normal text-[#1e2124]">
                        {data[key]}
                    </p>
                );
            // ... (너의 기존 스위치 분기들 그대로 유지)
            default:
                return typeof data[key] === 'number' ? (data[key] as number).toLocaleString() : data[key];
        }
    };

    const handleRedirect = () => {
        if (redirectUrl) router.push(`${redirectUrl}`);
    };

    return (
        <tr onClick={handleRedirect} ref={setNodeRef} style={style} className={className}>
            {/* ★ 왼쪽에 수동 주입하는 <td>들 (예: rowSpan 셀) */}
            {leadingCells?.map((cell) => (
                <React.Fragment key={cell.key}>{cell.node}</React.Fragment>
            ))}

            {/* 정규 컬럼들 (이번 행에서 제외할 키는 필터링) */}
            {flatColumns
                .filter((c) => !omit.has(c.key))
                .map((column) => (
                    <td
                        key={column.key}
                        onClick={(e) => {
                            if (column.key === 'checkbox') {
                                e.stopPropagation();
                                return;
                            }
                            if (column.onClick) {
                                e.stopPropagation();
                                column.onClick();
                                return;
                            }
                            if (onClick) {
                                e.stopPropagation();
                                onClick(data.id, column.key);
                            }
                        }}
                        className={`${column.width} ${isCenter(column.width)} ${
                            isUnClickable ? 'cursor-default' : column.key === 'dragId' ? 'cursor-move' : 'cursor-pointer'
                        } h-auto items-center whitespace-pre break-words border-r border-[#E6E8EA] px-5 text-[15px] last:border-r-0 ${column.className ?? ''}`}
                    >
                        {variantHandler(column.key)}
                    </td>
                ))}
        </tr>
    );
};

export default TitleTopTableRowCell;
