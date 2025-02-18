import { z } from 'zod';

export const UpdateCmsContentSchema = z.object({
    contentType: z.number()
        .min(28, "컨텐츠 타입은 28 이상 입니다"),
    
    content: z.string()
        .min(1, "컨텐츠 내용은 필수 입력값입니다")
});

export type UpdateCmsContentType = z.infer<typeof UpdateCmsContentSchema>; 