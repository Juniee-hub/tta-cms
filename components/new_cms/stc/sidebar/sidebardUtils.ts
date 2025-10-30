export const normalizePath = (s: string) => {
    if (!s) return '/';
    const noQ = s.split('?')[0].split('#')[0].trim();
    let p = decodeURI(noQ)
        .replace(/\/{2,}/g, '/')
        .replace(/\/+$/, '');
    if (!p.startsWith('/')) p = '/' + p;
    return p || '/';
};
export const dirname = (s: string) => {
    const p = normalizePath(s);
    if (p === '/') return '/';
    return p.replace(/\/[^/]+$/, '') || '/';
};
export const isSegmentPrefix = (path: string, base: string) => {
    const p = normalizePath(path).split('/').filter(Boolean);
    const b = normalizePath(base).split('/').filter(Boolean);
    if (b.length === 0) return true;
    if (p.length < b.length) return false;
    for (let i = 0; i < b.length; i++) if (p[i] !== b[i]) return false;
    return true;
};
const toSegs = (s: string) => normalizePath(s).split('/').filter(Boolean);
export const sectionBase3 = (s: string) => {
    const segs = toSegs(s);

    if (segs.length >= 3 && segs[0] === 'stc') return '/' + segs.slice(0, 3).join('/');

    return '/' + segs.slice(0, Math.min(3, segs.length)).join('/');
};
