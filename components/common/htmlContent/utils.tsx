/**
 * HTML 문자열의 이미지 src 속성을 process.env.NEXT_PUBLIC_BASE_URL로 처리하는 함수
 * replace 대신 DOMParser를 사용하여 HTML을 파싱하고 수정합니다.
 */
export const addBaseUrlToSrc = (htmlContent: string, site: string = 'portal'): string => {
    if (!htmlContent || typeof window === 'undefined') return htmlContent;
    
    const baseUrl = site === 'portal' ? process.env.NEXT_PUBLIC_BASE_URL : process.env.NEXT_PUBLIC_ADVISORY_SYSTEM_URL || '';
    if (!baseUrl) return htmlContent;
    
    try {
        // HTML 파싱을 위한 임시 컨테이너 생성
        const parser = new DOMParser();
        const doc = parser.parseFromString(`<div>${htmlContent}</div>`, 'text/html');
        
        // 모든 이미지 요소 선택
        const images = doc.querySelectorAll('img');
        const sources = doc.querySelectorAll('source');
        
        // src 속성 수정 함수
        const updateUrl = (url: string): string => {
            if (!url) return url;
            
            url = url.trim();
            if (url.startsWith('http://') || url.startsWith('https://')) {
                // 외부 URL은 그대로 유지
                return url;
            }
            
            // /api/로 시작하면 baseUrl과 결합
            if (url.startsWith('/api/')) {
                return `${baseUrl}${url}`;
            } else {
                // 상대 경로인 경우 /를 추가하여 결합
                return `${baseUrl}/${url}`;
            }
        };
        
        // srcset 속성 수정 함수
        const updateSrcSet = (srcset: string): string => {
            if (!srcset) return srcset;
            
            // srcset은 쉼표로 구분된 여러 URL을 포함할 수 있음
            return srcset.split(',').map(part => {
                const [url, ...descriptor] = part.trim().split(' ');
                return `${updateUrl(url)} ${descriptor.join(' ')}`;
            }).join(', ');
        };
        
        // 이미지 src와 srcset 속성 수정
        images.forEach(img => {
            const src = img.getAttribute('src');
            if (src) {
                img.setAttribute('src', updateUrl(src));
            }
            
            const srcset = img.getAttribute('srcset');
            if (srcset) {
                img.setAttribute('srcset', updateSrcSet(srcset));
            }
        });
        
        // source 태그의 srcset 속성 수정
        sources.forEach(source => {
            const srcset = source.getAttribute('srcset');
            if (srcset) {
                source.setAttribute('srcset', updateSrcSet(srcset));
            }
        });

        // 변경된 HTML 반환
        return doc.body.querySelector('div')?.innerHTML || htmlContent;
    } catch (error) {
        console.error('HTML 파싱 중 오류 발생:', error);
        return htmlContent;
    }
}; 