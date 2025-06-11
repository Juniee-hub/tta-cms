'use client';

import React from 'react';
import Link from 'next/link';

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

const TemporaryNavbar = () => {
    return (
        <nav className="rounded-md border border-gray-200 bg-gray-50 p-4 text-sm">
            <ul className="space-y-2">
                {breadcrumbMap.map(({ depth1, depth2 }) => (
                    <li key={depth1.segment}>
                        <Link href={`/${depth1.segment}`} className="font-semibold text-gray-800 hover:underline">
                            {depth1.label}
                        </Link>
                        {depth2 && (
                            <ul className="ml-4 mt-1 space-y-1 text-gray-700">
                                {depth2.map(({ segment: d2Seg, label: d2Label, filter, depth3 }) => (
                                    <li key={d2Seg}>
                                        <Link href={`/${depth1.segment}/${d2Seg}`} className="hover:underline">
                                            - {d2Label}
                                        </Link>

                                        {/* filter 항목 처리 */}
                                        {filter && (
                                            <ul className="ml-4 mt-0.5 text-gray-600">
                                                {filter.map((f) => {
                                                    const key = Object.keys(f)[0];
                                                    const label = f[key];
                                                    return (
                                                        <li key={key}>
                                                            <Link href={`/${depth1.segment}/${d2Seg}/${key}`} className="hover:underline">
                                                                • {label}
                                                            </Link>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        )}

                                        {/* depth3 항목 처리 */}
                                        {depth3 && (
                                            <ul className="ml-4 mt-0.5 text-gray-600">
                                                {depth3.map(({ segment: d3Seg, label: d3Label }) => (
                                                    <li key={d3Seg}>
                                                        <Link href={`/${depth1.segment}/${d2Seg}/${d3Seg}`} className="hover:underline">
                                                            • {d3Label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default TemporaryNavbar;
