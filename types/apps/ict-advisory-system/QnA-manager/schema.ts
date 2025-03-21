import { z } from 'zod';

// CreateCmsQnaAnswerReqDTO 스키마
export const CreateCmsQnaAnswerRequestSchema = z.object({
    boardId: z.number({
        required_error: '알림마당ID값은 필수 입력값입니다',
    })
        .int()
        .min(1, '알림마당ID값은 1보다 작을 수 없습니다')
        .max(9223372036854775807, '알림마당ID값은 9223372036854775807보다 클 수 없습니다'),

    answer: z.string({
        required_error: '답변내용은 필수 입력값입니다',
    })
        .min(1, '답변내용은 필수 입력값입니다')
        .max(1300, '답변내용은 1300자를 초과할 수 없습니다'),
});

// UpdateCmsQnaAnswerReqDTO 스키마
export const UpdateCmsQnaAnswerRequestSchema = z.object({
    // answerId: z.number({
    //     required_error: '답변ID값은 필수 입력값입니다',
    // })
    // .int()
    // .min(1, '답변ID값은 1보다 작을 수 없습니다')
    // .max(9223372036854775807, '답변ID값은 9223372036854775807보다 클 수 없습니다'),

    answer: z.string({
        required_error: '답변내용은 필수 입력값입니다',
    })
        .min(1, '답변내용은 필수 입력값입니다')
        .max(1300, '답변내용은 1300자를 초과할 수 없습니다'),

    deleteFileIds: z.array(
        z.number()
        .int()
        .positive('삭제 파일 ID는 양의 정수여야 합니다')
        .max(9223372036854775807, '파일 ID가 너무 큽니다')
    ).optional(),
});

// TypeScript 타입 정의
export type CreateCmsQnaAnswerRequestDTO = z.infer<typeof CreateCmsQnaAnswerRequestSchema>;
export type UpdateCmsQnaAnswerRequestDTO = z.infer<typeof UpdateCmsQnaAnswerRequestSchema>;
