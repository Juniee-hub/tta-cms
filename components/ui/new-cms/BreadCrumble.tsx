'use client';

import React from 'react';
import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface BreadcrumbDepthItem {
    segment: string;
    label: string;
    filter?: { [key: string]: string }[]; // optional
}

interface BreadcrumbMapItem {
    depth1: {
        segment: string;
        label: string;
    };
    depth2?: BreadcrumbDepthItem[];
    depth3?: { segment: string; label: string }[];
}

const breadcrumbMap: BreadcrumbMapItem[] = [
    {
        depth1: {
            segment: 'manage',
            label: '사업참가자 관리',
        },
        depth2: [
            { segment: 'current-situation', label: '사업참가자 현황' },
            { segment: 'list-of-applications', label: '사업참가자 신청목록' },
            { segment: 'payment-management', label: '납입관리' },
            { segment: 'qualification-management', label: '자격관리', filter: [{ all: '전체 회원 현황' }, { regular: '정회원' }, { associate: '준회원' }, { cooperation: '협력회원' }] },
        ],
    },
    {
        depth1: {
            segment: 'contents',
            label: '컨텐츠',
        },
        depth2: [
            { segment: 'site-introduce', label: '사이트 소개' },
            { segment: 'subscription-guide', label: '사업참가 가입안내' },
            { segment: 'organization-chart-of-tandardization-committee', label: '표준화위원회 조직도' },
            {
                segment: 'terms-conditions-management',
                label: '약관관리(개인정보 처리방침)',
            },
        ],
    },
    {
        depth1: {
            segment: 'reference',
            label: '자료실',
        },
        depth2: [
            { segment: 'post-register', label: '게시글 등록' },
            { segment: 'post-detail', label: '게시글 상세(수정)' },
        ],
    },
    {
        depth1: {
            segment: 'mail',
            label: '메일',
        },
        depth2: [
            { segment: 'shipment-history', label: '발송이력' },
            { segment: 'template-management', label: '템플릿 관리' },
        ],
        depth3: [
            { segment: 'register', label: '등록' },
            { segment: 'detail', label: '상세(수정)' },
        ],
    },
    {
        depth1: {
            segment: 'personal-information-inquiry-history',
            label: '개인정보조회이력',
        },
    },
];
const BreadCrumble = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [filter, setFilter] = useState<string | null>(null);

    useEffect(() => {
        setFilter(searchParams.get('filter'));
    }, [searchParams]);

    const segments = pathname.split('/').filter(Boolean); // ex: ['manage', 'qualification-management', 'regular']

    if (segments.length === 0) return null;

    const mapItem = breadcrumbMap.find((item) => item.depth1.segment === segments[0]);
    if (!mapItem) return null;

    const crumbs: string[] = [];

    // depth1
    crumbs.push(mapItem.depth1.label);

    // depth2
    const depth2Segment = segments[1];
    const depth2Item = mapItem.depth2?.find((d2) => d2.segment === depth2Segment);
    if (depth2Item) {
        crumbs.push(depth2Item.label);

        // depth2의 filter
        const depth2FilterSegment = segments[2];
        if (depth2FilterSegment && depth2Item.filter) {
            const filterLabelObj = depth2Item.filter.find((f) => Object.keys(f)[0] === depth2FilterSegment);
            if (filterLabelObj) {
                let label = filterLabelObj[depth2FilterSegment];
                if (filter) {
                    label += `_${filter}`;
                }
                crumbs.push(label);
            } else {
                crumbs.push(depth2FilterSegment + (filter ? `_${filter}` : ''));
            }
        }

        const depth3Segment = segments[2];
        const depth3Item = mapItem.depth3?.find((d3) => d3.segment === depth3Segment);
        if (depth3Segment && depth3Item && (!depth2Item?.filter || !depth2Item.filter.find((f) => Object.keys(f)[0] === depth3Segment))) {
            crumbs.push(depth3Item.label);
        }
    }

    // depth3
    // const depth3Segment = segments[2];
    // const depth3Item = mapItem.depth3?.find((d3) => d3.segment === depth3Segment);
    // if (depth3Segment && depth3Item && (!depth2Item?.filter || !depth2Item.filter.find((f) => Object.keys(f)[0] === depth3Segment))) {
    //     crumbs.push(depth3Item.label);
    // }

    return (
        <div className="flex h-[47px] w-full gap-2.5 self-stretch border-solid border-[#dddddd] bg-white">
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
};

export default BreadCrumble;
