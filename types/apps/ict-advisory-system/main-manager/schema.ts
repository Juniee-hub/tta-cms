import { z } from 'zod';

export const CreateCmsMainSchema = z.object({
    title: z.string({
        required_error: '제목은 필수 입력값입니다.',
    })
        .min(1, '제목은 필수 입력값입니다.')
        .max(100, '제목은 100자 이내여야합니다.'),
    
    type: z.number({
            required_error: '구분은 필수 입력값입니다.',
    })
        .min(1, '구분은 필수 입력값입니다')
        .refine((val) => val !== null, { message: '구분은 필수 입력값입니다.' }),
    
    // subType: z.string().optional(),
    
    displayOrder: z.number()
        .min(1, '표출 순서는 1보다 작을 수 없습니다.')
        .refine((val) => val !== null, { message: '표출 순서는 필수 입력값입니다.' }),
    
    activeFlag: z.string()
        .min(1, '반영여부는 필수 입력값입니다.')
        .refine((val) => val === 'Y' || val === 'N', { 
            message: "반영여부는 Y 또는 N 값만 허용합니다." 
        }),
        
    // url: z.string()
    //     .url('올바른 URL 형식을 입력해주세요.')
    //     .max(1000, 'URL은 1000자 이내여야 합니다.')
    //     .refine(
    //         (val) => val.startsWith('http://') || val.startsWith('https://'),
    //         { message: 'URL은 http:// 또는 https://로 시작해야 합니다.' }
    //     ),
}).refine((data) => {
    // type이 1021인 경우 subType이 필수이며 '01' 또는 '02'여야 함
    if (data.type === 1021) {
        return data.subType === '01' || data.subType === '02';
    }
    // 다른 type인 경우는 subType이 선택사항임
    return true;
}, {
    message: "하위 구분값 선택은 필수입니다.",
    path: ["subType"]
});

export const UpdateCmsMainSchema = z.object({
    bannerId: z.number()
        .min(1, '배너 아이디는 1보다 작을 수 없습니다.')
        .refine((val) => val !== null, { message: '배너 아이디는 필수 입력값입니다.' }),
    
    title: z.string({
        required_error: '제목은 필수 입력값입니다.',
    })
        .min(1, '제목은 필수 입력값입니다.')
        .max(100, '제목은 100자 이내여야합니다.'),
    
    type: z.number()
        .min(1, '구분은 필수 입력값입니다.')
        .refine((val) => val !== null, { message: '구분은 필수 입력값입니다.' }),
    
    // subType: z.string().optional(),
    
    displayOrder: z.number()
        .min(1, '표출 순서는 1보다 작을 수 없습니다.')
        .refine((val) => val !== null, { message: '표출 순서는 필수 입력값입니다.' }),
    
    activeFlag: z.string()
        .min(1, '반영여부는 필수 입력값입니다.')
        .refine((val) => val === 'Y' || val === 'N', { 
            message: "반영여부는 Y 또는 N 값만 허용합니다." 
        }),
    
    // url: z.string()
    //     .url('올바른 URL 형식을 입력해주세요.')
    //     .max(1000, 'URL은 1000자 이내여야 합니다.')
    //     .refine(
    //         (val) => val.startsWith('http://') || val.startsWith('https://'),
    //         { message: 'URL은 http:// 또는 https://로 시작해야 합니다.' }
    //     ),
    
    deleteFiles: z.array(z.number()).optional(),
}).refine((data) => {
    // type이 1021인 경우 subType이 필수이며 '01' 또는 '02'여야 함
    if (data.type === 1021) {
        return data.subType === '01' || data.subType === '02';
    }
    // 다른 type인 경우는 subType이 선택사항임
    return true;
}, {
    message: "하위 구분값 선택은 필수입니다.",
    path: ["subType"]
});

export type CreateCmsMainType = z.infer<typeof CreateCmsMainSchema>;
export type UpdateCmsMainType = z.infer<typeof UpdateCmsMainSchema>;