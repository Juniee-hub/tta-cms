import { z } from 'zod';

export const CreateCmsAuthSchema = z.object({
    authName: z.string()
        .min(1, "권한명은 필수 입력 항목입니다")
        .max(100, "권한명은 1 ~ 100 자 이하만 가능합니다"),
    
    cmsMenuIds: z.array(z.number())
});

export const UpdateCmsAuthSchema = z.object({
    authId: z.number()
        .min(1, "권한 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "권한 ID는 9223372036854775806 이하만 가능합니다"),
    
    authName: z.string()
        .min(1, "권한명은 필수 입력 항목입니다")
        .max(100, "권한명은 1 ~ 100 자 이하만 가능합니다"),
    
    addedCmsMenuIds: z.array(z.number()).optional(),
    deletedCmsMenuIds: z.array(z.number()).optional()
});

export const DeleteCmsAuthSchema = z.object({
    authId: z.number()
        .min(1, "삭제할 권한 ID는 1 이상이어야 합니다")
        .max(9223372036854775806, "삭제할 권한 ID는 9223372036854775806 이하만 가능합니다")
});

export type CreateCmsAuthType = z.infer<typeof CreateCmsAuthSchema>;
export type UpdateCmsAuthType = z.infer<typeof UpdateCmsAuthSchema>;
export type DeleteCmsAuthType = z.infer<typeof DeleteCmsAuthSchema>; 