import { z } from 'zod';

//#region TTA 직원 관리 수정
export const UpdateUserInfoSchema = z.object({
    targetLoginId: z.string({
        required_error: '변경 대상 유저의 로그인 아이디가 존재하지 않습니다',
        invalid_type_error: '변경 대상 유저의 로그인 아이디가 존재하지 않습니다',
    })
        // .min(1, '변경 대상 유저의 로그인 아이디는 필수 입력 항목입니다')
        .min(1, '변경 대상 유저의 로그인 아이디가 존재하지 않습니다')
        .max(100, '변경 대상 유저의 로그인 아이디는 1 ~ 100 자 까지 가능합니다.'),

    ttaStaffFlag: z
        .string()
        .min(1, 'TTA 직원 여부는 필수 입력 항목입니다')
        .regex(/^[YN]$/, 'TTA 직원 여부는 Y 또는 N만 가능합니다'),

    department: z
        .string()
        .min(1, '부서는 1 ~ 100 자 까지 가능합니다.')
        .max(100, '부서는 1 ~ 100 자 까지 가능합니다.'),
        // .optional(),

    position: z
        .string()
        .min(1, '직위는 1 ~ 100 자 까지 가능합니다.')
        .max(100, '직위는 1 ~ 100 자 까지 가능합니다.'),
        // .optional(),
});
//#endregion

//#region TTA 직원 관리 삭제
export const DeleteUserSchema = z.object({
    targetLoginId: z.string().min(1, '삭제 대상 유저의 로그인 아이디는 필수 입력 항목입니다').max(100, '삭제 대상 유저의 로그인 아이디는 1 ~ 100 자의 길이에서 가능합니다.'),
});
//#endregion
export type UpdateUserInfoType = z.infer<typeof UpdateUserInfoSchema>;
export type DeleteUserType = z.infer<typeof DeleteUserSchema>;
