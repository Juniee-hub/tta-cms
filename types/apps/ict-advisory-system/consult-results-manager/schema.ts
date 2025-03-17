import { z } from 'zod';

export const UpdateCmsExpertCnsutStatusSchema = z.object({
    adminId: z.string().min(1, "관리자 ID는 필수 입력값입니다."),
    cnsutId: z.number().min(1, "상담 ID값은 1보다 작을 수 없습니다."),
    reference: z.string().min(1, "참조 필드는 필수 입력값입니다."),
    scheduleId: z.number().min(1, "일정 ID값은 1보다 작을 수 없습니다."),
    specialNotes: z.string().min(1, "특별 메모는 필수 입력값입니다."), 
});

export type UpdateCmsExpertCnsutStatusType = z.infer<typeof UpdateCmsExpertCnsutStatusSchema>;
