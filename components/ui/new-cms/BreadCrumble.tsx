'use client';

import React from 'react';
import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

interface BreadcrumbDepth3Item {
    segment: string;
    label: string;
}

interface BreadcrumbDepth2Item {
    segment: string;
    label: string;
    filter?: { [key: string]: string }[];
    depth3?: BreadcrumbDepth3Item[];
}

interface BreadcrumbMapItem {
    depth1: {
        segment: string;
        label: string;
    };
    depth2?: BreadcrumbDepth2Item[];
}

const breadcrumbMap: BreadcrumbMapItem[] = [
    {
        depth1: {
            segment: 'manage',
            label: '사업참가자 관리',
        },
        depth2: [
            {
                segment: 'current-situation',
                label: '사업참가자현황',
                depth3: [
                    { segment: 'list', label: '목록' },
                    { segment: 'detail', label: '상세' },
                ],
            },
            {
                segment: 'list-of-applications',
                label: '사업참가자 신청목록',
                depth3: [{ segment: 'application', label: '사업참가신청서_신청' }],
            },
            {
                segment: 'payment-management',
                label: '납입관리',
                depth3: [{ segment: 'detail', label: '상세(회원사 관리)' }],
            },
            {
                segment: 'qualification-management',
                label: '자격관리',
                filter: [{ all: '전체 회원 현황' }, { regular: '정회원' }, { associate: '준회원' }, { cooperation: '협력회원' }],
                depth3: [{ segment: 'member-company-management', label: '회원사 관리' }],
            },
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
            {
                segment: 'template-management',
                label: '템플릿 관리',
                depth3: [
                    { segment: 'register', label: '등록' },
                    { segment: 'detail', label: '상세(수정)' },
                ],
            },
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

    const segments = pathname.split('/').filter(Boolean);
    if (segments.length === 0) return null;

    const [depth1Seg, depth2Seg, depth3Seg] = segments;

    const mapItem = breadcrumbMap.find((item) => item.depth1.segment === depth1Seg);
    if (!mapItem) return null;

    const crumbs: string[] = [];
    crumbs.push(mapItem.depth1.label);

    const depth2Item = mapItem.depth2?.find((d2) => d2.segment === depth2Seg);
    if (depth2Item) {
        crumbs.push(depth2Item.label);

        // filter 처리
        if (depth3Seg && depth2Item.filter) {
            const filterMatch = depth2Item.filter.find((f) => Object.keys(f)[0] === depth3Seg);
            if (filterMatch) {
                let label = filterMatch[depth3Seg];
                if (filter) label += `_${filter}`;
                crumbs.push(label);
                return renderCrumbs(crumbs); // filter와 depth3 충돌 방지
            }
        }

        // depth3 처리
        if (depth3Seg && depth2Item.depth3) {
            const depth3Item = depth2Item.depth3.find((d3) => d3.segment === depth3Seg);
            if (depth3Item) {
                crumbs.push(depth3Item.label);
            }
        }
    }

    return renderCrumbs(crumbs);
};

const renderCrumbs = (crumbs: string[]) => (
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

export default BreadCrumble;
