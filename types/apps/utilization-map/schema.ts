import { z } from 'zod';

export const CreateCmsUtilizationmapSchema = z.object({
    masterCategory: z
        .number()
        .min(1, '로드맵/전략맵, 활용맵 구분값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '로드맵/전략맵, 활용맵 구분값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '로드맵/전략맵, 활용맵 구분값을 입력해주세요' }),

    publishedDate: z.string().refine((value) => value.trim() !== '', { message: '활용맵 발행일을 입력해주세요.' }),

    title: z.string().min(1, '제목을 입력해주세요').max(200, '제목은 200자 이내여야 합니다.'),

    activeFlag: z.string().regex(/^([YN])$/, '발행여부는 Y 또는 N 값만 허용합니다.'),

    mainCodeId: z
        .number()
        .min(1, '정책은 필수 입력 항목입니다')
        .max(9223372036854775807, '정책은 필수 입력 항목입니다')
        // .min(1, '정책은 1보다 작을 수 없습니다.')
        // .max(9223372036854775807, '정책은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '정책은 필수 입력 항목입니다' }),
});

export const UpdateCmsUtilizationmapSchema = z.object({
    masterId: z
        .number()
        .min(1, '로드맵/전략맵, 활용맵 구분값은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '로드맵/전략맵, 활용맵 구분값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '로드맵/전략맵, 활용맵 구분값을 입력해주세요' }),

    publishedDate: z.string().refine((value) => value.trim() !== '', { message: '활용맵 발행일을 입력해주세요.' }),

    title: z.string().min(1, '제목을 입력해주세요').max(200, '제목은 200자 이내여야 합니다.'),

    mainCodeId: z
        .number()
        .min(1, '정책은 1보다 작을 수 없습니다.')
        .max(9223372036854775807, '정책은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '정책을 입력해주세요' }),

    activeFlag: z.string().regex(/^([YN])$/, '발행여부는 Y 또는 N 값만 허용합니다.'),
});

export type CreateCmsUtilizationmapType = z.infer<typeof CreateCmsUtilizationmapSchema>;
export type UpdateCmsUtilizationmapType = z.infer<typeof UpdateCmsUtilizationmapSchema>;
