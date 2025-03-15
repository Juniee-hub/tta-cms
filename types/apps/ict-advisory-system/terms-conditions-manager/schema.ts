import { z } from 'zod';

export const CreateCmsPolicySchema = z.object({
    title: z.string()
        .min(1, '이용약관명은 필수 입력값입니다')
        .max(300, '이용약관명은 300자를 초과할 수 없습니다.'),
    
    content: z.string({
        required_error: '이용약관 내용은 필수 입력값입니다',
    })
        .min(1, '이용약관 내용은 필수 입력값입니다'),
    
    type: z.string()
        .regex(/^(기업|전문가|자문신청서|경비신청서)$/, "약관 종류는 '기업', '전문가', '자문신청서', '경비신청서' 중 하나여야 합니다"),
    
    displayOrder: z.number()
        .min(1, '순서값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '순서값은 9223372036854775807보다 클 수 없습니다.'),
    
    startDate: z.string()
        .refine((val) => new Date(val) > new Date(), '시작일자는 현재 일자 이후여야 합니다')
        .transform((val) => new Date(val).toISOString()),
    
    endDate: z.string()
        .refine((val) => new Date(val) > new Date(), '종료일자는 현재 일자 이후여야 합니다')
        .transform((val) => new Date(val).toISOString()),
});

export const UpdateCmsPolicySchema = z.object({
    policyId: z.number()
        .min(1, '약관ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '약관ID값은 9223372036854775807보다 클 수 없습니다.'),
    
    title: z.string()
        .min(1, '이용약관명은 필수 입력값입니다')
        .max(300, '이용약관명은 300자를 초과할 수 없습니다.'),
    
    content: z.string()
        .min(1, '이용약관 내용은 필수 입력값입니다'),
    
    type: z.string()
        .regex(/^(기업|전문가|자문신청서|경비신청서)$/, "약관 종류는 '기업', '전문가', '자문신청서', '경비신청서' 중 하나여야 합니다"),
    
    displayOrder: z.number()
        .min(1, '순서값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '순서값은 9223372036854775807보다 클 수 없습니다.'),
    
    startDate: z.string()
        .refine((val) => new Date(val) > new Date(), '시작일자는 현재 일자 이후여야 합니다')
        .transform((val) => new Date(val).toISOString()),
    
    endDate: z.string()
        .refine((val) => new Date(val) > new Date(), '종료일자는 현재 일자 이후여야 합니다')
        .transform((val) => new Date(val).toISOString()),
});

export type CreateCmsPolicyType = z.infer<typeof CreateCmsPolicySchema>;
export type UpdateCmsPolicyType = z.infer<typeof UpdateCmsPolicySchema>;