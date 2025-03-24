import { z } from 'zod';

export const ChangeCmsMasterSchema = z.object({
    oldMasterLoginId: z.string()
        .min(1, "로그인 ID는 필수 입력 항목입니다")
        .max(100, "로그인 ID는 1~100 자의 길이에서 가능합니다"),
    newMasterLoginId: z.string()
        .min(1, "로그인 ID는 필수 입력 항목입니다")
        .max(100, "로그인 ID는 1~100 자의 길이에서 가능합니다")
});

export type ChangeCmsMasterType = z.infer<typeof ChangeCmsMasterSchema>; 