/** @type {import('next').NextConfig} */
const url = new URL(process.env.NEXT_PUBLIC_BASE_URL);
const advisorySystemUrl = new URL(process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL);
const iseApiUrl = process.env.NEXT_PUBLIC_ISE_API_URL ? new URL(process.env.NEXT_PUBLIC_ISE_API_URL) : null;
const isoCmsApiUrl = process.env.NEXT_PUBLIC_ISO_CMS_API_URL
    ? new URL(process.env.NEXT_PUBLIC_ISO_CMS_API_URL)
    : new URL('http://211.253.241.175:8050');
const stcApiUrl = process.env.NEXT_PUBLIC_STC_API_URL
    ? new URL(process.env.NEXT_PUBLIC_STC_API_URL)
    : null;

// ISO API URL 처리: 환경 변수가 이미 /api/v1/ISO/cms를 포함하는지 확인
const isoApiUrl = process.env.NEXT_PUBLIC_ISO_API_URL || 'http://211.253.241.175:8050';
// 환경 변수에 이미 /api/v1/ISO/cms가 포함되어 있으면 그대로 사용, 없으면 추가
const isoApiBaseUrl = isoApiUrl.includes('/api/v1/ISO/cms')
    ? isoApiUrl
    : `${isoApiUrl}/api/v1/ISO/cms`;

const nextConfig = {
    reactStrictMode: false, // 개발 모드 최적화
    eslint: {
        ignoreDuringBuilds: true,
    },
    basePath: process.env.NEXT_PRE_FIX,
    assetPrefix: process.env.NEXT_PRE_FIX,
    // Windows 파일 시스템 이슈 해결을 위한 설정
    webpack: (config, { isServer, dev }) => {
        // 개발 모드 최적화
        if (dev) {
            config.cache = {
                type: 'filesystem',
                buildDependencies: {
                    config: [__filename],
                },
            };

            // 청크 크기 최적화
            config.optimization = {
                ...config.optimization,
                splitChunks: {
                    chunks: 'all',
                    cacheGroups: {
                        default: false,
                        vendors: false,
                    },
                },
            };
        }

        // 파일 감시 비활성화 (수동 새로고침)
        config.watchOptions = {
            ignored: ['**/node_modules', '**/.next', '**/build_cache', '**/.git'],
            poll: false,
            aggregateTimeout: 300,
        };

        // 청크 타임아웃 대폭 증가
        config.output = {
            ...config.output,
            chunkLoadTimeout: 120000, // 120초로 증가
        };

        return config;
    },
    async redirects() {
        return [
            {
                source: '/', // 루트로 오면
                destination: process.env.NEXT_PRE_FIX, // /cms로 보낸다
                permanent: false,
                basePath: false, // 중요! basePath를 중복 적용하지 않도록
            },
        ];
    },
    async rewrites() {
        return {
            beforeFiles: [
                {
                    source: '/api/proxy/web-editor',
                    destination: `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/portal/web-editor`,
                    basePath: false,
                },
                {
                    source: '/api/proxy/:path*',
                    destination: `${process.env.NEXT_PUBLIC_BASE_URL}/api/:path*`,
                    basePath: false,
                },
                {
                    source: '/api/advisory/:path*',
                    destination: `${process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL}/:path*`,
                    basePath: false,
                },
                {
                    source: '/api/iso/:path*',
                    destination: `${isoCmsApiUrl.origin}/api/v1/ISO/cms/:path*`,
                    basePath: false,
                },
                ...(iseApiUrl
                    ? [
                        {
                            source: '/api/v1/ISE/:path*',
                            destination: `${process.env.NEXT_PUBLIC_ISE_API_URL}/api/v1/ISE/:path*`,
                            basePath: false,
                        },
                    ]
                    : []),
                {
                    source: '/api/iso/:path*',
                    destination: `${isoApiBaseUrl}/:path*`,
                    basePath: false,
                },
                ...(stcApiUrl
                    ? [
                        {
                            source: '/api/v1/stc/cms/:path*',
                            destination: `${stcApiUrl.origin}/api/v1/stc/cms/:path*`,
                            basePath: false,
                        },
                    ]
                    : []),
            ],
        };
    },
    typescript: {
        ignoreBuildErrors: true, // Ignores TypeScript errors during build
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https', // YouTube 이미지 URL은 HTTPS만 사용
                hostname: 'img.youtube.com',
                pathname: '/vi/**', // YouTube 썸네일 경로
            },
            {
                protocol: url.protocol.replace(':', ''), // 'http' or 'https'
                hostname: url.hostname, // e.g., '211.253.241.175'
                port: url.port, // e.g., '8090'
                pathname: '/api/v1/portal/cms/banners/file/**',
            },
        ],
        domains: ['211.253.241.175', 'img.youtube.com'],
    },
};

module.exports = nextConfig;
