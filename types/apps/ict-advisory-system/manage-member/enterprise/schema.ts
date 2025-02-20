import { z } from 'zod';

export const UpdateCmsCompRejectReasonSchema = z.object({
    compId: z.number()
        .min(1, "기업ID값은 필수 입력값입니다.")
        .refine(val => val !== null, { message: "기업ID값을 입력해주세요." }),

    status: z.number()
        .min(1, "기업ID값은 필수 입력값입니다.")
        .refine(val => val !== null, { message: "기업ID값을 입력해주세요." }),

    rejectReason: z.string()
        .max(100, "반려사유는 100자를 초과할 수 없습니다.")
        .optional(),
});

export type UpdateCmsCompRejectReasonType = z.infer<typeof UpdateCmsCompRejectReasonSchema>;