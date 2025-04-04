export const siteURL = (type: string, data: any) => {
    return `/apps/bulletin-board-management/${type}?siteNameEng=${data.siteNameEng}&siteNameKr=${data.siteNameKr}&siteCodeId=${data.siteCodeId}`
}