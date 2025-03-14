import { z } from 'zod';

export const ExampleFormSchema = z.object({
    title: z.string()
        .min(1, { message: '제목을 입력해주세요' })
        .max(100, { message: '제목은 최대 100자까지 입력 가능합니다' })
        .describe('제목'),

    content: z.string()
        .min(1, { message: '내용은 필수 입력 항목입니다' })
        .max(2000, { message: '내용은 최대 2000자까지 입력 가능합니다' })
        .describe('내용'),

    displayFlag: z.enum(['Y', 'N'], {
        required_error: '표시여부를 선택해주세요',
    }).describe('표시여부'),

    attachments: z.array(
        z.object({
            fileName: z.string(),
            fileSize: z.number().optional()
        })
    ).optional().describe('첨부파일'),

    registDate: z.string()
        .min(1, { message: '등록일을 선택해주세요' })
        .describe('등록일')
});

export type ExampleFormType = z.infer<typeof ExampleFormSchema>; 