import { z } from 'zod';

export const CreateCmsCodeSchema = z.object({
    codeName: z.string()
        .min(1, '코드명은 필수 입력값입니다')
        .max(100, '코드명 100자를 초과할 수 없습니다.'),
    
    upCodeId: z.number()
        .min(1, '상위코드ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '상위코드ID는 9223372036854775807보다 클 수 없습니다.'),
    
    activeFlag: z.string()
        .regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

export const UpdateCmsCodeSchema = z.object({
    codeId: z.number()
        .min(1, '코드ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '코드ID는 9223372036854775807보다 클 수 없습니다.'),
    
    codeName: z.string()
        .min(1, '코드명은 필수 입력값입니다')
        .max(100, '코드명 100자를 초과할 수 없습니다.'),
    
    upCodeId: z.number()
        .min(1, '상위코드ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '상위코드ID는 9223372036854775807보다 클 수 없습니다.'),
    
    activeFlag: z.string()
        .regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
});

export type CreateCmsCodeType = z.infer<typeof CreateCmsCodeSchema>;
export type UpdateCmsCodeType = z.infer<typeof UpdateCmsCodeSchema>;