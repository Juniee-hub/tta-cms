import { z } from 'zod';

export const UpdateCmsAdminTransferSchema = z.object({
    originAdminId: z.string()
        .min(1, "현재 관리자ID값은 필수 입력값입니다.")
        .max(100, "관리자ID값은 100자를 초과할 수 없습니다."),

    targetAdminId: z.string()
        .min(1, "이관할 관리자ID값은 필수 입력값입니다.")
        .max(100, "관리자ID값은 100자를 초과할 수 없습니다."),
});

export type UpdateCmsAdminTransferType = z.infer<typeof UpdateCmsAdminTransferSchema>;
