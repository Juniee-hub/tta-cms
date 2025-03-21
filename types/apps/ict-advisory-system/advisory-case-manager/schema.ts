import { z } from 'zod';

export const createCaseRequestSchema = z.object({
    compName: z.string().min(1, '기업명은 필수입니다').max(100, '기업명은 100자 이하여야 합니다'),
    createdDate: z.string().datetime().optional(),
    cnsutYear: z.number().int().positive('연도는 양의 정수여야 합니다'),
    title: z.string().min(1, '제목은 필수입니다').max(300, '제목은 300자 이하여야 합니다'),
    content: z
        .string()
        .refine((val) => val.length > 0, {
            message: '본문 입력은 필수 입력 항목입니다',
        }),
    caseCateReqDTOList: z.array(
        z.number().int().positive('카테고리 ID는 양의 정수여야 합니다')
    ).min(1, { 
        message: '최소 하나의 카테고리를 선택해 주세요' 
    }).superRefine((val, ctx) => {
        if (!val) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: '최소 하나의 카테고리를 선택해 주세요'
            });
        }
    }),
    file: z.custom<File>((val) => {
        return (val !== null && val !== undefined && val !== '' && val instanceof File) || (val instanceof FileList && val.length > 0 && val[0] instanceof File);
    }, '이미지는 필수 입력 항목입니다'),
});

export const updateCaseRequestSchema = z.object({
    // caseId: z.number().int().positive('Case ID는 양의 정수여야 합니다'),
    compName: z.string().min(1, '기업명은 필수입니다').max(100, '기업명은 100자 이하여야 합니다'),
    title: z.string().min(1, '제목은 필수입니다').max(300, '제목은 300자 이하여야 합니다'),
    content: z
        .string()
        .refine((val) => val.length > 0, {
            message: '본문 입력은 필수 입력 항목입니다',
        }),
    cnsutYear: z.number().int().positive('연도는 양의 정수여야 합니다'),
    createdDate: z.string().datetime().optional(),
    caseCateReqDTOList: z.array(z.number().int().positive('카테고리 ID는 양의 정수여야 합니다')).min(1, { message: '최소 하나의 카테고리를 선택해 주세요' }).superRefine((val, ctx) => {
        if (!val) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: '최소 하나의 카테고리를 선택해 주세요'
            });
        }
    }),

    file: z.custom<File | string>((val) => {
        return val !== null && val !== undefined;
    }, '이미지는 필수 입력 항목입니다'),
});

export type createCaseRequestDTO = z.infer<typeof createCaseRequestSchema>;
export type updateCaseRequestDTO = z.infer<typeof updateCaseRequestSchema>;
