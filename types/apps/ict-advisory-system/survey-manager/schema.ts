import { z } from 'zod';

// 공통으로 사용되는 패턴
const YN_PATTERN = z.string().regex(/^[YN]$/, '활성여부는 Y 또는 N 값만 허용합니다');

// CreateCmsSurveyReqDTO 스키마
export const CreateCmsSurveyRequestSchema = z.object({
    title: z.string({
        required_error: '제목은 필수 입력값입니다',
    })
        .min(1, '제목은 필수 입력값입니다')
        .max(100, '제목은 100자를 초과할 수 없습니다'),

    postingStartDate: z.string({
        required_error: '시작일은 필수 입력값입니다',
    })
        .min(1, '시작일은 필수 입력값입니다')
        .max(10, '시작일은 10자를 초과할 수 없습니다'),

    postingEndDate: z.string({
        required_error: '종료일은 필수 입력값입니다',
    })
        .min(1, '종료일은 필수 입력값입니다')
        .max(10, '종료일은 10자를 초과할 수 없습니다'),

    activeFlag: YN_PATTERN,

    copiedSurveyId: z.number()
        .int()
        .min(1, '설문 ID값은 1보다 작을 수 없습니다')
        .max(9223372036854775807, '설문 ID값은 9223372036854775807보다 클 수 없습니다')
        .optional(),
});

// UpdateCmsSurveyReqDTO 스키마
export const UpdateCmsSurveyRequestSchema = z.object({
    surveyId: z.number({
        required_error: '설문ID값은 필수값입니다',
    })
        .int()
        .min(1, '설문 ID값은 1보다 작을 수 없습니다')
        .max(9223372036854775807, '설문 ID값은 9223372036854775807보다 클 수 없습니다'),

    title: z.string({
        required_error: '제목은 필수 입력값입니다',
    })
        .min(1, '제목은 필수 입력값입니다')
        .max(100, '제목은 100자를 초과할 수 없습니다'),

    postingStartDate: z.string({
        required_error: '시작일은 필수 입력값입니다',
    })
        .min(1, '시작일은 필수 입력값입니다')
        .max(10, '시작일은 10자를 초과할 수 없습니다'),

    postingEndDate: z.string({
        required_error: '종료일은 필수 입력값입니다',
    })
        .min(1, '종료일은 필수 입력값입니다')
        .max(10, '종료일은 10자를 초과할 수 없습니다'),

    activeFlag: YN_PATTERN,
});

// CreateCmsSurveyItemReqDTO 스키마
export const CreateCmsSurveyItemRequestSchema = z.object({
    surveyItemId: z.number().optional(),

    respType: z.number({
        required_error: '문장형식은 필수값입니다',
    }),

    activeFlag: YN_PATTERN,

    duplicateRespFlag: YN_PATTERN.optional(),

    itemQuestion: z.string({
        required_error: '설문항목질문은 필수 입력값입니다',
    })
        .min(1, '설문항목질문은 필수 입력값입니다')
        .max(100, '설문항목질문은 100자를 초과할 수 없습니다'),

    surveyId: z.number({
        required_error: '설문ID값은 필수값입니다',
    })
        .int()
        .min(1, '설문ID값은 1보다 작을 수 없습니다')
        .max(9223372036854775807, '설문ID값은 9223372036854775807보다 클 수 없습니다'),

    surveyItemOptionList: z.array(z.any()).optional(), // CreateCnsutSurveyItemOption 타입 정의 필요
});

// UpdateCmsSurveyItemReqDTO 스키마
export const UpdateCmsSurveyItemRequestSchema = z.object({
    surveyItemId: z.number({
        required_error: '설문항목값은 필수값입니다',
    }),

    respType: z.number({
        required_error: '문장형식은 필수값입니다',
    }),

    activeFlag: YN_PATTERN,

    duplicateRespFlag: YN_PATTERN.optional(),

    itemQuestion: z.string({
        required_error: '설문항목질문은 필수 입력값입니다',
    })
        .min(1, '설문항목질문은 필수 입력값입니다')
        .max(100, '설문항목질문은 100자를 초과할 수 없습니다'),

    surveyItemOptionList: z.array(z.any()).optional(), // UpdateCnsutSurveyItemOption 타입 정의 필요
});

// TypeScript 타입 정의
export type CreateCmsSurveyRequestDTO = z.infer<typeof CreateCmsSurveyRequestSchema>;
export type UpdateCmsSurveyRequestDTO = z.infer<typeof UpdateCmsSurveyRequestSchema>;
export type CreateCmsSurveyItemRequestDTO = z.infer<typeof CreateCmsSurveyItemRequestSchema>;
export type UpdateCmsSurveyItemRequestDTO = z.infer<typeof UpdateCmsSurveyItemRequestSchema>;

