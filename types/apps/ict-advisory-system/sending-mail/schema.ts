import { z } from "zod";

export const CreateMailTemplateRequestSchema = z.object({
    title: z.string({
        required_error: '제목은 필수 입력값입니다',
    })
        .min(1, '제목은 필수 입력값입니다')
        .max(300, '제목은 300자를 초과할 수 없습니다'),

    content: z.string({
        required_error: '내용은 필수 입력값입니다',
    })
        .min(1, '내용은 필수 입력값입니다')
        .max(1300, '내용은 1300자를 초과할 수 없습니다'),
});

export const UpdateMailTemplateRequestSchema = z.object({
    // mailTemplateId: z.number({
    //     required_error: '템플릿 아이디는 필수 입력값입니다',
    // })
    //     .int()
    //     .min(1, '템플릿 아이디는 1보다 작을 수 없습니다')
    //     .max(9223372036854775807, '템플릿 아이디는 9223372036854775807보다 클 수 없습니다'),

    title: z.string({
        required_error: '제목은 필수 입력값입니다',
    })
        .min(1, '제목은 필수 입력값입니다')
        .max(300, '제목은 300자를 초과할 수 없습니다'),

    content: z.string({
        required_error: '내용은 필수 입력값입니다',
    })
        .min(1, '내용은 필수 입력값입니다')
        .max(1300, '내용은 1300자를 초과할 수 없습니다'),
});

export type CreateMailTemplateReqDTO = z.infer<typeof CreateMailTemplateRequestSchema>;
export type UpdateMailTemplateReqDTO = z.infer<typeof UpdateMailTemplateRequestSchema>;
