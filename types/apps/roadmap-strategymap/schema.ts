import { z } from 'zod';

export const UpdateCmsRoadmapSchema = z.object({
    masterId: z
        .number()
        .min(1, '로드맵 ID 값은 필수 입력 항목입니다.')
        .max(9223372036854775807, '로드맵 ID 값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '로드맵 ID 값은 필수 입력 항목입니다.' }),

    publishedDate: z.string().refine((val) => val !== null, { message: '활용맵 발행일을 입력해주세요' }),

    mainCodeId: z
        .number()
        .min(1, '정책 코드값은 필수 입력 항목입니다.')
        .max(9223372036854775807, '정책 코드값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '정책을 입력해주세요' }),

    activeFlag: z
        .string()
        .min(1, '발행여부를 입력해주세요')
        .regex(/^([YN])$/, '발행여부는 Y 또는 N 값만 허용합니다.'),

    fileDeleteFlag: z
        .string()
        .min(1, '파일삭제 여부를 입력해주세요')
        .regex(/^([YN])$/, '파일삭제 여부는 Y 또는 N 값만 허용합니다.'),

    file: z.custom<File | string>((val) => {
        return val !== null && val !== undefined;
    }, '이미지는 필수 입력 항목입니다'),
});

export const CreateCmsRoadmapSchema = z.object({
    masterCategory: z
        .number()
        .min(1, '(로드맵/전략맵, 활용맵)구분값은 필수 입력 항목입니다.')
        .max(9223372036854775807, '(로드맵/전략맵, 활용맵)구분값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '(로드맵/전략맵, 활용맵)구분값은 필수 입력 항목입니다.' }),

    publishedDate: z.string().min(1, '로드맵/전략맵 발행일은 필수 입력 항목입니다.'),

    activeFlag: z
        .string()
        .min(1, '발행여부를 입력해주세요')
        .regex(/^([YN])$/, '발행여부는 Y 또는 N 값만 허용합니다.'),

    mainCodeId: z
        .number()
        .min(1, '정책은 필수 입력 항목입니다.')
        .max(9223372036854775807, '정책값은 9223372036854775807보다 클 수 없습니다.')
        .refine((val) => val !== null, { message: '정책은 필수 입력 항목입니다.' }),

    file: z.custom<File>((val) => {
        console.log('val', val);
        return (val !== null && val !== undefined && val !== '' && val instanceof File) || (val instanceof FileList && val.length > 0 && val[0] instanceof File);
    }, '이미지는 필수 입력 항목입니다'),

    version: z.number().min(1, '버전은 필수 입력 항목입니다.'),
});

export type UpdateCmsRoadmapType = z.infer<typeof UpdateCmsRoadmapSchema>;
export type CreateCmsRoadmapType = z.infer<typeof CreateCmsRoadmapSchema>;
