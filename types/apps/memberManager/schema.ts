import { z } from 'zod';

export const CreateUserInfoAuditLogSchema = z.object({
    siteCodeId: z.number()
        .min(2, "사이트 코드는 2만 가능합니다")
        .max(2, "사이트 코드는 2만 가능합니다"),
    
    taskType: z.string()
        .min(1, "수행업무는 필수 입력 항목입니다")
        .regex(/^(조회)$/, "수행업무는 조회만 입력 가능합니다"),
    
    purpose: z.string()
        .min(1, "열람목적은 필수 입력 항목입니다")
        .max(1300, "열람목적은 1 ~ 1300 자의 길이에서 가능합니다"),
    
    taskUserIp: z.string()
        .min(1, "IP 주소는 필수 입력 항목입니다")
        .regex(/^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/, 
            "IP 주소 형식이 올바르지 않습니다"),
    
    targetUser: z.string()
        .min(1, "정보주체 id는 필수 입력 항목입니다")
        .max(100, "정보주체 id는 1 ~ 100 자의 길이에서 가능합니다")
});

export type CreateUserInfoAuditLogType = z.infer<typeof CreateUserInfoAuditLogSchema>; 