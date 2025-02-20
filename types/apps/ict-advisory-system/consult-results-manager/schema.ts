import { z } from 'zod';

export const UpdateCmsExpertCnsutStatusSchema = z.object({
    expertRsltId: z.number()
        .min(1, "자문결과ID값 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "자문결과ID값 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "전문가 자문결과ID값은 필수입력입니다." }),
});

export type UpdateCmsExpertCnsutStatusType = z.infer<typeof UpdateCmsExpertCnsutStatusSchema>;