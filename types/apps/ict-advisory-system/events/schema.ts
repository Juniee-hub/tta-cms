import { z } from "zod";

export const CreateEventSchema = z.object({
    title: z.string({
        required_error: '행사 일정 제목에 대한 값은 필수 입력값입니다',
        invalid_type_error: '행사 일정 제목에 대한 값은 필수 입력값입니다',
    })
        .min(1, '행사 일정 제목에 대한 값은 필수 입력값입니다')
        .max(300, '행사 일정 제목은 300자를 초과할 수 없습니다'),

    summary: z.string({
        required_error: '행사 일정 내용에 대한 값은 필수 입력값입니다',
        invalid_type_error: '행사 일정 내용에 대한 값은 필수 입력값입니다',
    })
        .min(1, '행사 일정 내용에 대한 값은 필수 입력값입니다')
        .max(3000, '행사 일정 내용은 3000자를 초과할 수 없습니다'),

    url: z.string()
        .max(4000, '외부 링크의 길이는 4000자를 초과할 수 없습니다.')
        .regex(/^[a-zA-Z0-9\-._~:/?#\[\]@!$&'()*+,;=]*$/, '외부 링크는 영어, 숫자, 특수문자만 입력 가능합니다.')
        .optional()
        .nullable()
        .transform(val => val === '' ? null : val),

    potShowFlag: z.string({
        required_error: '게시여부는 필수 입력값입니다',
        invalid_type_error: '게시여부는 필수 입력값입니다',
    })
        .min(1, '게시여부는 필수 입력값입니다')
        .regex(/^[YN]$/, '게시여부는 Y 또는 N 값만 허용합니다.'),

    startDate: z.string({
        required_error: '시작일자는 필수입력값입니다.',
        invalid_type_error: '시작일자는 필수입력값입니다.',
    })
        .min(1, '시작일자는 필수입력값입니다.'),

    endDate: z.string({
        required_error: '종료일자는 필수입력값입니다.',
        invalid_type_error: '종료일자는 필수입력값입니다.',
    })
        .min(1, '종료일자는 필수입력값입니다.'),
});

export const UpdateEventSchema = CreateEventSchema.extend({
    stdScheduleId: z.number()
        .min(1, '행사일정 ID는 필수입력값입니다.'),
});

export type CreateEventType = z.infer<typeof CreateEventSchema>;
export type UpdateEventType = z.infer<typeof UpdateEventSchema>;
