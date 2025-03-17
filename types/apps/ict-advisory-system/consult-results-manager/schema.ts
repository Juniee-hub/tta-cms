import { z } from 'zod';

export const UpdateCmsExpertCnsutStatusSchema = z.object({
    expertRsltId: z
        .number()
        .min(1, '자문결과ID값 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '자문결과ID값 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '전문가 자문결과ID값은 필수입력입니다.' }),
});

export type UpdateCmsExpertCnsutStatusType = z.infer<typeof UpdateCmsExpertCnsutStatusSchema>;

// 250317
export const CreateCmsAdminOpinionReqDTO = z.object({
    adminId: z.string().min(1, '관리자ID값은 필수 입력값입니다').max(100, '관리자ID값은 100자를 초과할 수 없습니다.'),

    specialNotes: z
        .string({
            required_error: '특이사항은 필수 입력값입니다',
        })
        .min(1, '특이사항은 필수 입력값입니다')
        .max(1300, '특이사항은 1300자를 초과할 수 없습니다.'),

    reference: z
        .string({
            required_error: '참고사항은 필수 입력값입니다',
        })
        .min(1, '참고사항은 필수 입력값입니다')
        .max(1300, '참고사항은 1300자를 초과할 수 없습니다.'),

    // scheduleId: z.number()
    //     .min(1, "일정ID값은 1보다 작을 수 없습니다.")
    //     .max(9223372036854775807, "일정ID값은 9223372036854775807보다 클 수 없습니다."),
});

export type CreateCmsAdminOpinionReqDTOType = z.infer<typeof CreateCmsAdminOpinionReqDTO>;
