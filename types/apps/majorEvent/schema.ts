import { z } from 'zod';

export const UpdateCmsScheduleSiteFlagSchema = z.object({
    siteNameEng: z.string().min(1, '사이트 이름은 최소 1자 이상이어야 합니다.').max(255, '사이트 이름은 255자 이하이어야 합니다.'),
    showFlag: z
        .string()
        .min(1, '표출여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '표출여부는 Y 또는 N만 가능합니다'),
    potShowFlag: z
        .string()
        .min(1, '포털 표출 여부는 필수 입력값입니다')
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
});

export const UpdateCmsStdScheduleSchema = z.object({
    siteNameEng: z.string().min(1, '사이트 이름은 최소 1자 이상이어야 합니다.').max(255, '사이트 이름은 255자 이하이어야 합니다.'),
    potShowFlag: z
        .string()
        .min(1, '포털 표출 여부는 필수 입력값입니다')
        .regex(/^[YN]$/, "포털 표출 여부는 'Y' 또는 'N'만 입력 가능합니다"),
    showFlag: z
        .string()
        .min(1, '표출여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, '표출여부는 Y 또는 N만 가능합니다'),
});

export type UpdateCmsScheduleSiteFlagType = z.infer<typeof UpdateCmsScheduleSiteFlagSchema>;
export type UpdateCmsStdScheduleType = z.infer<typeof UpdateCmsStdScheduleSchema>;
