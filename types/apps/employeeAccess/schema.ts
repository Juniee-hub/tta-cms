import { z } from 'zod';

export const CreateManagerAuthSchema = z.object({
    targetLoginId: z.string()
        .min(1, "관리자 로그인 ID는 필수 입력 항목입니다")
        .max(100, "관리자 로그인 ID는 1 ~ 100자 까지 가능합니다"),
    
    authIds: z.array(z.number())
        .min(1, "추가할 권한을 선택해주세요")
});

export const DeleteManagerAuthSchema = z.object({
    targetLoginId: z.string()
        .min(1, "관리자 로그인 ID는 필수 입력 항목입니다")
        .max(100, "관리자 로그인 ID는 1 ~ 100자 까지 가능합니다"),
    
    authIds: z.array(z.number())
        .min(1, "삭제할 권한을 선택해주세요")
});

export type CreateManagerAuthType = z.infer<typeof CreateManagerAuthSchema>;
export type DeleteManagerAuthType = z.infer<typeof DeleteManagerAuthSchema>; 