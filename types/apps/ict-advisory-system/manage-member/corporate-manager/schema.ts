import { z } from "zod";

const UpdateCmsManagerStatusSchema = z.object({
    memberId: z.string()
        .min(1, "회원ID값은 필수 입력값입니다."),
    
    status: z.number()
        .min(1, "활동상태값은 필수 입력값입니다.")
        .refine(val => val !== null, { message: "활동상태값을 입력해주세요." }),
    
    notes: z.string()
        .max(100, "사유는 100자를 초과할 수 없습니다.")
        .optional(),
});

export type UpdateCmsManagerStatusType = z.infer<typeof UpdateCmsManagerStatusSchema>;