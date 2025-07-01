import { z } from 'zod';

export const UpdateCmsContentSchema = z.object({
    contentType: z.number().min(28, '컨텐츠 타입은 28 이상 입니다'),
    contentName: z.string().optional(),
    contentTypeName: z.string().optional(),
    content: z.string({required_error: '내용은 필수 입력 항목입니다'}).min(1, '내용은 필수 입력 항목입니다'),
});

export type UpdateCmsContentType = z.infer<typeof UpdateCmsContentSchema>;
