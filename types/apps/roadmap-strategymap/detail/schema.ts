import { z } from 'zod';

export const CreateCmsRoadmapDetailSchema = z.object({
    title: z.string().min(1, '제목을 입력하세요.').max(200, '제목은 200자 이내여야 합니다.'),

    subCodeId: z
        .number()
        .min(1, '카테고리값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '카테고리값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '카테고리는 필수값 입니다.' }),

    writer: z.string().min(1, '저자를 입력하세요').max(200, '저자는 200자 이내여야 합니다.'),

    department: z.string().min(1, '소속을 입력하세요').max(200, '소속은 200자 이내여야 합니다.'),

    masterId: z
        .number()
        .min(1, '로드맵 ID값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '로드맵 ID값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '로드맵 ID값을 입력하세요' }),

    file: z.custom<File | string | null | undefined>((val) => {
        return val === null || val === undefined || typeof val === 'string' || val instanceof File;
    }, '이미지는 필수 입력 항목입니다'),
});

export const UpdateCmsRoadmapDetailSchema = z.object({
    title: z.string().min(1, '제목을 입력하세요').max(200, '제목은 200자 이내여야 합니다.'),

    subCodeId: z
        .number()
        .min(1, '카테고리는 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '카테고리는 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '카테고리를 입력하세요' }),

    writer: z.string().min(1, '저자를 입력하세요').max(200, '저자는 200자 이내여야 합니다.'),

    department: z.string().min(1, '소속을 입력하세요').max(200, '소속은 200자 이내여야 합니다.'),

    file: z.union([z.instanceof(File, { message: '파일을 업로드하세요.' }), z.string().nullable()]).refine((val) => val !== null && val !== undefined, {
        message: '파일을 선택해 주세요.',
    }),
});

// 타입 추론
export type CreateCmsRoadmapDetailType = z.infer<typeof CreateCmsRoadmapDetailSchema>;
export type UpdateCmsRoadmapDetailType = z.infer<typeof UpdateCmsRoadmapDetailSchema>;
