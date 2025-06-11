import { z } from 'zod';

export const UpdateCmsExpertStatusSchema = z.object({
    expertId: z.string().min(1, '전문가ID값은 필수 입력값입니다.').max(100, '전문가ID는 100자를 초과할 수 없습니다.'),

    status: z
        .number()
        .min(1, '신청상태값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '신청상태값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '신청상태값은 필수 입력값입니다' }),

    rejectReason: z.string().max(100, '사유는 100자를 초과할 수 없습니다.').optional(),
});

export const UpdateCmsExpertInfoSchema = z.object({
    expertId: z.string().min(1, '전문가ID값은 필수 입력값입니다.').max(100, '전문가ID는 100자를 초과할 수 없습니다.'),

    publicFlag: z
        .number()
        .min(1, '외부 공개 선택은 필수값 입니다.')
        .max(9223372036854775807, '외부 공개 여부값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '외부 공개 여부를 입력해주세요' }),

    type: z
        .number()
        // .min(1, '전문가 부류값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '전문가 부류값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '전문가 부류를 입력해주세요' }),

    cate: z
        .number()
        // .min(1, '구분값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '구분값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '구분값을 입력해주세요' }),

    additionalInfo: z.string().optional(),

    recognizedExpert: z.string().max(300, '우수 전문가의 내용은 300자를 초과할 수 없습니다.').optional(),

    additionalFlag: z.number().refine((val) => val === 299 || val === 300, { message: '추가 정보 여부를 선택해주세요' }),

    others: z.string().max(300, '기타의 내용은 300자를 초과할 수 없습니다.').optional(),
});

export type UpdateCmsExpertStatusType = z.infer<typeof UpdateCmsExpertStatusSchema>;
export type UpdateCmsExpertInfoType = z.infer<typeof UpdateCmsExpertInfoSchema>;
