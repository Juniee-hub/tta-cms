import { z } from 'zod';

export const CreateIpSchema = z.object({
    name: z.string()
        .min(1, "관리용 이름은 필수 입력 항목입니다")
        .max(100, "관리용 이름은 1 ~ 100자 까지 가능합니다"),
    
    ipAddr: z.string()
        .min(1, "IP 주소는 필수 입력 항목입니다")
        .regex(
            /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
            "IP 주소 형식이 올바르지 않습니다."
        ),
    
    permitFlag: z.string()
        .min(1, "허용 여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "허용 여부는 Y 또는 N 만 가능합니다")
});

export const UpdateIpSchema = z.object({
    ipId: z.number()
        .min(1, "허용 ip ID는 1 이상 이어야 합니다")
        .max(9223372036854775806, "허용 ip ID는 9223372036854775806 이하만 가능합니다"),
    
    name: z.string()
        .min(1, "관리용 이름은 필수 입력 항목입니다")
        .max(100, "관리용 이름은 1 ~ 100자 까지 가능합니다"),
    
    ipAddr: z.string()
        .min(1, "IP 주소는 필수 입력 항목입니다")
        .regex(
            /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$/,
            "IP 주소 형식이 올바르지 않습니다."
        ),
    
    permitFlag: z.string()
        .min(1, "허용 여부는 필수 입력 항목입니다")
        .regex(/^[YN]$/, "허용 여부는 Y 또는 N 만 가능합니다")
});

export type CreateIpType = z.infer<typeof CreateIpSchema>;
export type UpdateIpType = z.infer<typeof UpdateIpSchema>; 