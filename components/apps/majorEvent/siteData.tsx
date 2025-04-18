export const siteURL = (type: string, data: any) => {
    return `/apps/majorEvent?siteNameEng=${encodeURIComponent(data.siteNameEng)}&siteNameKr=${encodeURIComponent(data.siteNameKr)}&siteCodeId=${encodeURIComponent(data.siteCodeId)}`
}