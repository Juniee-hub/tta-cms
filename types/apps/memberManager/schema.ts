import { z } from 'zod';

export const CreateUserInfoAuditLogSchema = z.object({
    taskType: z
        .string()
        .min(1, '수행업무는 필수 입력 항목입니다')
        .regex(/^(조회)$/, '수행업무는 조회만 입력 가능합니다'),

    purpose: z.string().min(1, '열람 사유는 필수 입력 항목입니다').max(1300, '열람 사유는 1 ~ 1300 자의 길이에서 가능합니다'),
});

export type CreateUserInfoAuditLogType = z.infer<typeof CreateUserInfoAuditLogSchema>;
