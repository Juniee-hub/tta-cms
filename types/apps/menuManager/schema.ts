import { z } from 'zod';

export const UpdateCmsMenuSchema = z.object({
    cmsMenuId: z.number()
        .min(1, "CMS 메뉴 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "CMS 메뉴 ID는 9223372036854775806 이하만 가능합니다"),
    
    activeFlag: z.string()
        .min(1, "사용여부는 필수입니다")
        .regex(/^[YN]$/, "사용여부는 Y 또는 N 이어야 합니다"),
    
    upMenuId: z.number()
        .min(1, "상위 메뉴 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "상위 메뉴 ID는 9223372036854775806 이하만 가능합니다")
});

export type UpdateCmsMenuType = z.infer<typeof UpdateCmsMenuSchema>; 