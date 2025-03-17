import { z } from 'zod';

export const CreateMenuSchema = z.object({
    upMenuId: z.number()
        .min(1, '상위메뉴ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '상위메뉴ID는 9223372036854775807보다 클 수 없습니다.'),
    
    menuName: z.string({
        required_error: '메뉴명은 필수 입력값입니다',
    })
        .min(1, '메뉴명은 필수 입력값입니다')
        .max(30, '메뉴명은 30자를 초과할 수 없습니다.'),
    
    accessAuthedFlag: z.string()
        .regex(/^([YN])$/, '로그인여부는 Y 또는 N 값만 허용합니다.'),
    
    activeFlag: z.string()
        .regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
    
    outFlag: z.string()
        .regex(/^([YN])$/, '외부링크여부는 Y 또는 N 값만 허용합니다.'),
    
    menuUrl: z.string()
        .max(300, '메뉴 url은 300자를 초과할 수 없습니다.'),
    
    content: z.string().optional(),
});

export const UpdateMenuSchema = z.object({
    menuId: z.number()
        .min(1, '메뉴ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '메뉴ID는 9223372036854775807보다 클 수 없습니다.'),
    
    upMenuId: z.number()
        .min(1, '상위메뉴ID는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '상위메뉴ID는 9223372036854775807보다 클 수 없습니다.'),
    
    menuName: z.string({
        required_error: '메뉴명은 필수 입력값입니다',
    })
        .min(1, '메뉴명은 필수 입력값입니다')
        .max(30, '메뉴명은 30자를 초과할 수 없습니다.'),
    
    accessAuthedFlag: z.string()
        .regex(/^([YN])$/, '로그인여부는 Y 또는 N 값만 허용합니다.'),
    
    activeFlag: z.string()
        .regex(/^([YN])$/, '활성여부는 Y 또는 N 값만 허용합니다.'),
    
    outFlag: z.string()
        .regex(/^([YN])$/, '외부링크여부는 Y 또는 N 값만 허용합니다.'),
    
    menuUrl: z.string()
        .max(300, '메뉴 url은 300자를 초과할 수 없습니다.'),
    
    content: z.string().optional(),
});

export type CreateMenuType = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuType = z.infer<typeof UpdateMenuSchema>;