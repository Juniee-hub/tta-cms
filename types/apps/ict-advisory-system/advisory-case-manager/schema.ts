import { z } from 'zod';

export const UpdateCmsModelDisplayOrderUnitSchema = z.object({
    modelId: z.number()
        .min(1, "모델 ID값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "모델 ID값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "모델 ID값을 입력해주세요" }),

    displayOrder: z.number()
        .min(1, "순서값은 1보다 작을 수 없습니다.")
        .max(9223372036854775807, "순서값은 9223372036854775807보다 클 수 없습니다.")
        .refine(val => val !== null, { message: "순서값을 입력해주세요" })
});

export type UpdateCmsModelDisplayOrderUnitType = z.infer<typeof UpdateCmsModelDisplayOrderUnitSchema>;