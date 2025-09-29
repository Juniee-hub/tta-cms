'use client';

import React from 'react';
import { useEffect, useState } from 'react';
import { ReadonlyURLSearchParams, usePathname, useSearchParams } from 'next/navigation';
import type { BreadcrumbNode } from '@/constants/breadCrumble';

interface Props {
    data: BreadcrumbNode[];
    domain: string;
}

const BreadCrumble = ({ data, domain }: Props) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [filter, setFilter] = useState<string | null>(null);

    useEffect(() => {
        setFilter(searchParams.get('filter'));
    }, [searchParams]);

    const segments = pathname.split('/').filter(Boolean);
    const routeSegments = segments[0] === domain ? segments.slice(1) : segments;
    function getAllQueryValues(params: ReadonlyURLSearchParams, excludeKeys: string[] = []): string | null {
        const values: string[] = [];

        for (const [key, value] of Array.from(params.entries())) {
            if (excludeKeys.includes(key)) continue;

            if (key.startsWith('hidden')) continue;

            if (key.startsWith('page')) continue;

            if (value == null || value === '') continue;

            values.push(value);
        }

        return values.length > 0 ? values.join('_') : null;
    }

    const crumbs: string[] = [];

    let currentNodes: BreadcrumbNode[] | undefined = data;

    const depth1Seg = routeSegments[0];
    const depth1Node = currentNodes?.find((n) => n.segment === depth1Seg);
    if (!depth1Node) return null;

    crumbs.push(depth1Node.label);
    currentNodes = depth1Node.children;

    for (let i = 1; i < routeSegments.length; i++) {
        const seg = routeSegments[i];

        const filterNode = currentNodes?.find((n) => Array.isArray(n.filter) && n.filter.length > 0);
        if (filterNode && seg) {
            const match = filterNode.filter!.find((f) => Object.prototype.hasOwnProperty.call(f, seg));
            if (match) {
                let label = match[seg];
                if (filter) label += `_${filter}`;
                crumbs.push(label);
                currentNodes = undefined;
                break;
            }
        }

        const node = currentNodes?.find((n) => n.segment === seg);
        if (!node) break;

        crumbs.push(node.label);
        currentNodes = node.children;
    }

    if (routeSegments.length >= 2) {
        const suffix = getAllQueryValues(searchParams, ['filter']);
        if (suffix) {
            const lastIdx = crumbs.length - 1;
            if (lastIdx >= 1) {
                crumbs[lastIdx] = `${crumbs[lastIdx]}_${suffix}`;
            }
        }
    }

    return renderCrumbs(crumbs);
};

const renderCrumbs = (crumbs: string[]) => (
    <div className="flex h-[47px] w-full gap-2.5 self-stretch border-b border-solid border-[#dddddd] bg-white">
        <div className="flex items-center justify-center gap-1.5 border-r border-[#cdd1d0] px-5 py-3">
            {crumbs.map((text, index) => (
                <React.Fragment key={index}>
                    {index > 0 && (
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" viewBox="0 0 16 17" fill="none">
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M5.60357 13.6582C5.80061 13.8772 6.13783 13.8949 6.35677 13.6979L11.6901 8.89806C11.8025 8.79692 11.8667 8.65284 11.8667 8.50165C11.8667 8.35046 11.8025 8.20637 11.6901 8.10522L6.35679 3.3049C6.13786 3.10784 5.80064 3.12558 5.60359 3.34451C5.40653 3.56344 5.42427 3.90067 5.6432 4.09772L10.5361 8.50161L5.64322 12.905C5.42428 13.102 5.40653 13.4393 5.60357 13.6582Z"
                                fill="#B1B8BE"
                            />
                        </svg>
                    )}
                    <p>
                        <span className={`text-[15px] font-semibold ${index === 0 ? 'text-[#4361ee]' : 'text-[#1e2124]'}`}>{text}</span>
                    </p>
                </React.Fragment>
            ))}
        </div>
    </div>
);

export default BreadCrumble;
