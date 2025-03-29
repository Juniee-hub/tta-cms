import { z } from 'zod';

// 기술분류 등록 - postCreateTechCate
export const CreateTechCateSchema = z.object({
    codeNameKr: z.string().min(1, '코드명은 필수 입력값입니다').max(100, '코드명은 100자를 초과할 수 없습니다.'),

    startDate: z
        .string({
            required_error: '시작일은 필수 입력값입니다',
        })
        .min(1, '시작일은 필수 입력값입니다')
        .max(10, '시작일은 10자를 초과할 수 없습니다.')
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '시작일은 YYYY-MM-DD 형식이어야 합니다'),

    endDate: z
        .string({
            required_error: '종료일은 필수 입력값입니다',
        })
        .min(1, '종료일은 필수 입력값입니다')
        .max(10, '종료일은 10자를 초과할 수 없습니다.')
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '종료일은 YYYY-MM-DD 형식이어야 합니다'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),

    copyTechCateId: z.number().optional(),
});

// 기술분류 수정 - postUpdateTechCate
export const UpdateTechCateSchema = z.object({
    codeId: z.number().min(1, '수정할 기술분류 코드 ID는 1보다 작을 수 없습니다.').max(9223372036854775807, '수정할 기술분류 코드 ID는 9223372036854775807보다 클 수 없습니다.'),

    codeNameKr: z
        .string({
            required_error: '코드명은 필수 입력값입니다',
        })
        .min(1, '코드명은 필수 입력값입니다')
        .max(100, '코드명은 100자를 초과할 수 없습니다.'),

    startDate: z
        .string({
            required_error: '시작일은 필수 입력값입니다',
        })
        .min(1, '시작일은 필수 입력값입니다')
        .max(10, '시작일은 10자를 초과할 수 없습니다.')
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '시작일은 YYYY-MM-DD 형식이어야 합니다'),

    endDate: z
        .string({
            required_error: '종료일은 필수 입력값입니다',
        })
        .min(1, '종료일은 필수 입력값입니다')
        .max(10, '종료일은 10자를 초과할 수 없습니다.')
        .regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, '종료일은 YYYY-MM-DD 형식이어야 합니다'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

// 대분류 등록 - postCreateMainCate
export const CreateMainCateSchema = z.object({
    techCateCodeId: z.number().min(1, '기술분류 코드값은 1보다 작을 수 없습니다.').max(9223372036854775807, '기술분류 코드값은 9223372036854775807보다 클 수 없습니다.'),

    codeNameKr: z
        .string({
            required_error: '대분류명은 필수 입력값입니다',
        })
        .min(1, '대분류명은 필수 입력값입니다')
        .max(100, '대분류명은 100자를 초과할 수 없습니다.'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

// 대분류 수정 - postUpdateMainCate
export const UpdateMainCateSchema = z.object({
    codeId: z.number().min(1, '대분류 코드값은 1보다 작을 수 없습니다.').max(9223372036854775807, '대분류 코드값은 9223372036854775807보다 클 수 없습니다.'),

    codeNameKr: z
        .string({
            required_error: '대분류명은 필수 입력값입니다',
        })
        .min(1, '대분류명은 필수 입력값입니다')
        .max(100, '대분류명은 100자를 초과할 수 없습니다.'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

// 중분류 등록 - postCreateSubCate
export const CreateSubCateSchema = z.object({
    mainCateCodeId: z.number().min(1, '대분류 코드값은 1보다 작을 수 없습니다.').max(9223372036854775807, '대분류 코드값은 9223372036854775807보다 클 수 없습니다.'),

    codeNameKr: z
        .string({
            required_error: '중분류명은 필수 입력값입니다',
        })
        .min(1, '중분류명은 필수 입력값입니다')
        .max(100, '중분류명은 100자를 초과할 수 없습니다.'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

// 중분류 수정 - postUpdateSubCate
export const UpdateSubCateSchema = z.object({
    codeId: z.number().min(1, '중분류 코드값은 1보다 작을 수 없습니다.').max(9223372036854775807, '중분류 코드값은 9223372036854775807보다 클 수 없습니다.'),

    codeNameKr: z
        .string({
            required_error: '중분류명은 필수 입력값입니다',
        })
        .min(1, '중분류명은 필수 입력값입니다')
        .max(100, '중분류명은 100자를 초과할 수 없습니다.'),

    activeFlag: z.string().regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

export type UpdateTechCateType = z.infer<typeof UpdateTechCateSchema>;
export type CreateTechCateType = z.infer<typeof CreateTechCateSchema>;
export type UpdateMainCateType = z.infer<typeof UpdateMainCateSchema>;
export type CreateMainCateType = z.infer<typeof CreateMainCateSchema>;
export type UpdateSubCateType = z.infer<typeof UpdateSubCateSchema>;
export type CreateSubCateType = z.infer<typeof CreateSubCateSchema>;
